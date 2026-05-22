import { notFound, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { StudioEditor } from '@/components/StudioEditor';
import type { CardData, CardRow } from '@/lib/types';
import { DEFAULT_CARD_DATA } from '@/lib/default-data';

export const dynamic = 'force-dynamic';

interface Params { id: string }

export default async function CardEditor({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: row, error } = await supabase
    .from('cards')
    .select('id, owner_id, name, data, image_path, created_at, updated_at')
    .eq('id', id)
    .single<CardRow>();

  if (error || !row) notFound();
  if (row.owner_id !== user.id) notFound();

  // Refresh signed URL for the hero image (long-lived).
  let imageUrl = '';
  if (row.image_path) {
    const { data: signed } = await supabase.storage
      .from('card-images')
      .createSignedUrl(row.image_path, 60 * 60 * 24);
    if (signed?.signedUrl) imageUrl = signed.signedUrl;
  }

  const initialData: CardData = { ...DEFAULT_CARD_DATA, ...row.data, imageUrl };

  return (
    <StudioEditor
      cardId={row.id}
      ownerId={user.id}
      ownerEmail={user.email ?? ''}
      initialData={initialData}
      initialImagePath={row.image_path}
    />
  );
}
