import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { blankCardData } from '@/lib/default-data';

export async function GET(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    const { origin } = new URL(request.url);
    return NextResponse.redirect(`${origin}/login`);
  }

  const data = blankCardData();
  const { data: inserted, error } = await supabase
    .from('cards')
    .insert({
      owner_id: user.id,
      name: data.name || 'Thẻ bài mới',
      data,
    })
    .select('id')
    .single();

  const { origin } = new URL(request.url);
  if (error || !inserted) {
    return NextResponse.redirect(
      `${origin}/cards?error=${encodeURIComponent(error?.message || 'create_failed')}`,
    );
  }
  return NextResponse.redirect(`${origin}/cards/${inserted.id}`);
}
