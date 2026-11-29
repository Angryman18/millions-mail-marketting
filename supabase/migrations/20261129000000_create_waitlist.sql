-- Waitlist / "notify me" subscribers.
create table if not exists public.waitlist (
  id          uuid primary key default gen_random_uuid(),
  email       text not null,
  source      text not null default 'hero',
  user_agent  text,
  created_at  timestamptz not null default now(),
  notified_at timestamptz
);

-- One row per email, case-insensitive.
create unique index if not exists waitlist_email_lower_idx
  on public.waitlist (lower(email));

-- Lock the table down: RLS on with NO policies means the public
-- (publishable/anon) key can neither read nor write. Inserts happen only
-- from the Next.js server action using the secret key, after the captcha
-- has been verified — so bots can't skip the captcha by calling the
-- Supabase REST API directly.
alter table public.waitlist enable row level security;
