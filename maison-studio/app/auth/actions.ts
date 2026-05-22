'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { createClient } from '@/lib/supabase/server';

export async function login(prevState: { error?: string } | null, formData: FormData) {
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  const next = String(formData.get('next') || '/cards');

  if (!email || !password) return { error: 'Vui lòng nhập email và mật khẩu' };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: viFromAuthError(error.message) };

  revalidatePath('/', 'layout');
  redirect(next);
}

export async function signup(prevState: { error?: string; info?: string } | null, formData: FormData) {
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');

  if (!email || !password) return { error: 'Vui lòng nhập email và mật khẩu' };
  if (password.length < 8) return { error: 'Mật khẩu cần ít nhất 8 ký tự' };

  const supabase = await createClient();
  const origin = (await headers()).get('origin') ?? '';
  const { error, data } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=/cards`,
    },
  });
  if (error) return { error: viFromAuthError(error.message) };

  // If Supabase project has "Confirm email" enabled, session is null.
  if (!data.session) {
    return {
      info: 'Đã tạo tài khoản. Vui lòng kiểm tra email để xác nhận trước khi đăng nhập.',
    };
  }

  revalidatePath('/', 'layout');
  redirect('/cards');
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/');
}

function viFromAuthError(msg: string) {
  const m = msg.toLowerCase();
  if (m.includes('invalid login') || m.includes('invalid credentials'))
    return 'Sai email hoặc mật khẩu';
  if (m.includes('email not confirmed'))
    return 'Email chưa xác nhận. Vui lòng kiểm tra hộp thư.';
  if (m.includes('already') && m.includes('registered'))
    return 'Email này đã đăng ký. Vui lòng đăng nhập.';
  return msg;
}
