import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { logout } from '@/app/auth/actions';
import type { CardRow } from '@/lib/types';
import { CardTileActions } from './tile-actions';

export const dynamic = 'force-dynamic';

export default async function CardsList() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: rows, error } = await supabase
    .from('cards')
    .select('id, owner_id, name, data, image_path, created_at, updated_at')
    .order('updated_at', { ascending: false });

  const cards: CardRow[] = (rows as CardRow[] | null) ?? [];

  // Generate signed thumbnail URLs in bulk.
  const thumbs: Record<string, string> = {};
  const withImage = cards.filter((c) => c.image_path);
  if (withImage.length > 0) {
    const { data: signed } = await supabase.storage
      .from('card-images')
      .createSignedUrls(withImage.map((c) => c.image_path!), 60 * 60);
    if (signed) {
      signed.forEach((s, i) => {
        if (s.signedUrl) thumbs[withImage[i].id] = s.signedUrl;
      });
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <Link href="/cards" className="brand">
          <div className="brand-mark">M·I</div>
          <div>
            <div className="brand-name">MAISON · STUDIO</div>
            <div className="brand-sub">DANH SÁCH THẺ BÀI</div>
          </div>
        </Link>
        <div className="topbar-r">
          <div className="account">
            <span className="account-email">{user.email}</span>
            <form action={logout}>
              <button type="submit" className="t-btn ghost">Đăng xuất</button>
            </form>
          </div>
        </div>
      </header>

      <main className="cards-page">
        <div className="cards-head">
          <div>
            <h1>Thẻ bài <em>của bạn</em></h1>
            <div className="cards-head-sub">
              {cards.length} thẻ · Cập nhật mới nhất ở đầu
            </div>
          </div>
          <Link href="/cards/new" className="t-btn primary">+ Tạo thẻ bài mới</Link>
        </div>

        {error && <div className="auth-error">Lỗi tải danh sách: {error.message}</div>}

        {cards.length === 0 ? (
          <div className="empty">
            <h2>Chưa có thẻ bài nào</h2>
            <p>Bấm "Tạo thẻ bài mới" để bắt đầu</p>
            <Link href="/cards/new" className="t-btn primary">+ Tạo thẻ bài mới</Link>
          </div>
        ) : (
          <div className="cards-grid">
            {cards.map((c) => (
              <div key={c.id} className="card-tile">
                <Link href={`/cards/${c.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="card-tile-thumb">
                    {thumbs[c.id] && <img src={thumbs[c.id]} alt={c.name} />}
                  </div>
                  <div className="card-tile-body">
                    <div className="card-tile-eyebrow">{c.data?.eyebrow || '—'}</div>
                    <div className="card-tile-name">{c.name || 'Thẻ bài mới'}</div>
                    <div className="card-tile-meta">
                      <span>{c.data?.address2 || '—'}</span>
                      <span>{formatDate(c.updated_at)}</span>
                    </div>
                  </div>
                </Link>
                <CardTileActions cardId={c.id} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: '2-digit' });
}
