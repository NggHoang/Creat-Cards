# Maison Studio

Hệ thống tạo thẻ bài bất động sản cao cấp — Next.js 15 + Supabase + Vercel.

## Stack

- **Next.js 15** (App Router, Server Actions, React 18)
- **Supabase**: Postgres (cards), Storage (hero images), Auth (email/password)
- **Vercel**: hosting
- **html2canvas**: client-side PNG export

## Architecture

```
app/
  page.tsx                 # Landing (redirects authed users → /cards)
  login/, signup/          # Email + password
  auth/actions.ts          # login, signup, logout server actions
  auth/callback/route.ts   # OAuth/email-confirm callback
  cards/page.tsx           # List of user's cards
  cards/new/route.ts       # Creates blank card → redirects to /cards/[id]
  cards/[id]/page.tsx      # Studio editor (server) — fetches row, signs image URL
  cards/[id]/actions.ts    # saveCard, deleteCard server actions
components/
  PortraitCard.tsx         # 520×auto editorial sheet
  NoirCard.tsx             # 820×auto noir & gold
  StudioForm.tsx           # 9-section editor form
  ImageUploader.tsx        # Uploads to Supabase Storage with signed URLs
  StudioEditor.tsx         # Client shell — autosave, view switcher, PNG download
lib/supabase/
  client.ts                # Browser client
  server.ts                # Server client (uses cookies)
  middleware.ts            # Session refresh + protected-route redirects
supabase/migrations/
  0001_init.sql            # Tables, RLS, storage bucket, storage policies
```

## Setup

### 1. Supabase

Create a project at supabase.com. Then run the migration once:

```bash
psql "postgresql://postgres:<DB_PASSWORD>@db.<PROJECT_REF>.supabase.co:5432/postgres" \
  -f supabase/migrations/0001_init.sql
```

This creates:
- `public.cards` table with RLS so each user only sees their own rows
- Auto `updated_at` trigger
- `card-images` private storage bucket with per-user folder isolation

### 2. Env vars

Copy `.env.local.example` → `.env.local` and fill in from Supabase **Settings → API**:

```
NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon or publishable key>
```

The publishable key (`sb_publishable_…`) and the legacy `anon` JWT both work.

### 3. Local dev

```bash
npm install
npm run dev          # → http://localhost:3000
npm run typecheck    # tsc --noEmit
npm run build        # production build
```

### 4. Deploy to Vercel

```bash
npx vercel link        # link to project
npx vercel env add NEXT_PUBLIC_SUPABASE_URL production
npx vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
npx vercel --prod
```

Or push to GitHub and connect at vercel.com → Add New Project. Set the same
two env vars in the Vercel dashboard.

## Data model

```sql
public.cards (
  id            uuid pk default gen_random_uuid(),
  owner_id      uuid → auth.users(id) on delete cascade,
  name          text,
  data          jsonb,         -- the full CardData (lib/types.ts)
  image_path    text,          -- storage object key, null if no image
  created_at    timestamptz,
  updated_at    timestamptz    -- auto-updated by trigger
)
```

Image objects live at `card-images/<user_id>/<card_id>/<timestamp>.<ext>` —
storage RLS uses `storage.foldername(name)[1]` to scope reads/writes per user.

## How saving works

The studio editor debounces edits 700 ms then calls `saveCard()` (server
action). It updates `data` + `name` + `image_path` atomically. The header
shows a `Đang lưu…` / `✓ Đã lưu` indicator.

Images upload directly from the browser to Supabase Storage. After upload, a
365-day signed URL is stored in `data.imageUrl` for preview. Server pages
re-sign the URL on each request so it's always fresh.

## Security notes

- All routes under `/cards/*` are guarded by `middleware.ts` — unauthed users
  redirect to `/login?next=…`.
- Server actions re-check `auth.uid()` via Supabase RLS, so a bad client can't
  forge `owner_id`.
- Storage bucket is **private**; only signed URLs (per request) expose images.
- No service-role key is ever sent to the client. The current build does not
  use `SUPABASE_SERVICE_ROLE_KEY` at all — RLS handles authorization end-to-end.
