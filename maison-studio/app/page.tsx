import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function Landing() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect('/cards');

  return (
    <div className="landing">
      <header className="topbar">
        <Link href="/" className="brand">
          <div className="brand-mark">M·I</div>
          <div>
            <div className="brand-name">MAISON · STUDIO</div>
            <div className="brand-sub">HỆ THỐNG TẠO THẺ BÀI BẤT ĐỘNG SẢN</div>
          </div>
        </Link>
        <div className="topbar-r">
          <Link href="/login" className="t-btn ghost">Đăng nhập</Link>
          <Link href="/signup" className="t-btn primary">Tạo tài khoản</Link>
        </div>
      </header>

      <main className="landing-main">
        <div className="landing-card">
          <div className="landing-eyebrow">PORTRAIT · NOIR · ULTRA-LUXURY</div>
          <h1 className="landing-h">
            Thẻ bài bất động sản — <em>chuẩn editorial</em>
          </h1>
          <p className="landing-sub">
            Nhập một lần — xuất Portrait Sheet & Noir &amp; Gold. PNG độ phân giải cao,
            lưu trữ trên cloud, đồng bộ mọi thiết bị.
          </p>
          <div className="landing-cta">
            <Link href="/signup" className="t-btn primary">Bắt đầu miễn phí →</Link>
            <Link href="/login" className="t-btn ghost">Đã có tài khoản</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
