'use client';

import { use } from 'react';
import { useActionState } from 'react';
import Link from 'next/link';
import { login } from '@/app/auth/actions';

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next: nextParam } = use(searchParams);
  const next = nextParam || '/cards';
  const [state, action, pending] = useActionState(login, null);

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <Link href="/" className="auth-brand">
          <div className="brand-mark">M·I</div>
          <div className="auth-sub">MAISON · STUDIO</div>
        </Link>

        <div>
          <h1 className="auth-title">
            Đăng <em>nhập</em>
          </h1>
        </div>

        {state?.error && <div className="auth-error">{state.error}</div>}

        <form action={action} className="auth-form">
          <input type="hidden" name="next" value={next} />
          <div className="fld">
            <div className="fld-h"><label className="fld-l">Email</label></div>
            <input className="inp" type="email" name="email" required autoComplete="email" />
          </div>
          <div className="fld">
            <div className="fld-h"><label className="fld-l">Mật khẩu</label></div>
            <input
              className="inp"
              type="password"
              name="password"
              required
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className="t-btn primary" disabled={pending}>
            {pending ? 'Đang đăng nhập…' : 'Đăng nhập →'}
          </button>
        </form>

        <div className="auth-foot">
          <span>Chưa có tài khoản?</span>
          <Link href="/signup" className="t-link">Tạo tài khoản</Link>
        </div>
      </div>
    </div>
  );
}
