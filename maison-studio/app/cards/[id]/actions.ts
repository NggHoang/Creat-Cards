'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import type { CardData } from '@/lib/types';

export async function saveCard(id: string, data: CardData, imagePath: string | null) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: 'Bạn cần đăng nhập' };

  const { error } = await supabase
    .from('cards')
    .update({
      name: data.name || 'Thẻ bài mới',
      data,
      image_path: imagePath,
    })
    .eq('id', id)
    .eq('owner_id', user.id);

  if (error) return { ok: false, error: error.message };
  revalidatePath('/cards');
  return { ok: true };
}

export async function deleteCard(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: 'Bạn cần đăng nhập' };

  // Best-effort: clean up storage objects under this card's prefix.
  const prefix = `${user.id}/${id}`;
  const { data: files } = await supabase.storage.from('card-images').list(prefix);
  if (files && files.length > 0) {
    await supabase.storage
      .from('card-images')
      .remove(files.map((f) => `${prefix}/${f.name}`));
  }

  const { error } = await supabase
    .from('cards')
    .delete()
    .eq('id', id)
    .eq('owner_id', user.id);
  if (error) return { ok: false, error: error.message };

  revalidatePath('/cards');
  redirect('/cards');
}
