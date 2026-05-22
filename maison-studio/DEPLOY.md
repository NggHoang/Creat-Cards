# Deploy guide — Maison Studio

Step-by-step để đưa app lên production.

## 1. Chạy migration Supabase

Vào **Supabase Dashboard** → project của bạn → **SQL Editor** → **New query**.

Copy toàn bộ nội dung `supabase/migrations/0001_init.sql` → paste → **Run**.

Migration tạo:
- Table `public.cards` (với RLS — mỗi user chỉ thấy thẻ của mình)
- Trigger `cards_touch_updated_at` để auto-update `updated_at`
- Storage bucket `card-images` (private)
- Storage RLS — mỗi user chỉ truy cập folder `<user_id>/...` của mình

Re-runnable: chạy lại nhiều lần không sao (mọi statement đều `if not exists` / `drop if exists`).

**Sau khi chạy xong**, kiểm tra:
- **Table Editor** → thấy `cards` table
- **Storage** → thấy bucket `card-images` (Public = No)
- **Authentication** → **Providers** → bật **Email** (mặc định đã bật)
- (Tùy chọn) **Authentication** → **URL Configuration** → thêm Site URL = `https://your-domain.vercel.app` để link xác nhận email hoạt động.

## 2. Import repo lên Vercel

1. Vào **vercel.com** → **Add New… → Project**
2. Chọn **Import Git Repository** → tìm repo `maison-studio` vừa push
3. **Root Directory**: `maison-studio` (vì repo có cả `Studio.html` ở root)
4. Framework Preset: tự detect Next.js — giữ nguyên defaults

## 3. Set env vars trên Vercel

Trong màn hình Import, mở section **Environment Variables**, paste:

```
NEXT_PUBLIC_SUPABASE_URL = https://etgwawvnyqdzzlfmtijm.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = sb_publishable_YUh4nuhH0_gH6FyoeTJNDw_05MtSJH8
```

Chọn cả 3 environments (Production / Preview / Development). Click **Deploy**.

## 4. Sau khi deploy

Vercel build sẽ chạy ~2 phút. Khi xong, bạn có URL `https://<project>.vercel.app`.

Vào Supabase → **Authentication → URL Configuration**:
- **Site URL**: `https://<project>.vercel.app`
- **Redirect URLs**: thêm `https://<project>.vercel.app/auth/callback`

Test flow:
1. Mở URL → landing page
2. Click "Tạo tài khoản" → đăng ký email + password
3. Check inbox cho confirmation email (nếu Supabase project bật "Confirm email")
4. Login → tự redirect vào `/cards`
5. "+ Tạo thẻ bài mới" → vào studio editor
6. Edit form → thấy "Đang lưu…" → "✓ Đã lưu" sau 700ms
7. Upload ảnh → xem trong preview cả 2 thẻ
8. "Tải hình ảnh" → download 2 file PNG

## 5. Custom domain (tùy chọn)

Vercel project → **Settings → Domains** → add domain → trỏ DNS theo hướng dẫn. Sau đó update Supabase **Site URL** + **Redirect URLs** sang custom domain.

## Troubleshooting

| Lỗi | Khắc phục |
|---|---|
| Login → "Sai email hoặc mật khẩu" sau khi vừa signup | Project Supabase đang yêu cầu xác nhận email. Vào **Authentication → Providers → Email** → tắt "Confirm email" (hoặc click link trong email) |
| Upload ảnh fail với "row level security" | Migration chưa chạy hoàn chỉnh → quay lại bước 1, run lại SQL |
| Card list trống dù đã tạo | Check console — có thể env vars set thiếu. Vercel → Settings → Environment Variables → confirm 2 keys ở Production |
| "Tải hình ảnh" lỗi CORS với ảnh | Bucket storage đang private, signed URL hợp lệ. Nếu vẫn lỗi, html2canvas crossorigin failed — thử kéo dài thời gian signed URL trong `lib/supabase/server.ts` |
