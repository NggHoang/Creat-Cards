'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { signup } from '@/app/auth/actions';

export default function SignupPage() {
  const [state, action, pending] = useActionState(signup, null);

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <Link href="/" className="auth-brand">
          <div className="brand-mark">M·I</div>
          <div className="auth-sub">MAISON · STUDIO</div>
        </Link>

        <div>
          <h1 className="auth-title">
            Tạo <em>tài khoản</em>
          </h1>
        </div>

        {state?.error && <div className="auth-error">{state.error}</div>}
        {state?.info && <div className="auth-info">{state.info}</div>}

        <form action={action} className="auth-form">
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
              minLength={8}
              autoComplete="new-password"
            />
            <div className="fld-hint">Tối thiểu 8 ký tự.</div>
          </div>
          <button type="submit" className="t-btn primary" disabled={pending}>
            {pending ? 'Đang tạo…' : 'Tạo tài khoản →'}
          </button>
        </form>

        <div className="auth-foot">
          <span>Đã có tài khoản?</span>
          <Link href="/login" className="t-link">Đăng nhập</Link>
        </div>
      </div>
    </div>
  );
}
