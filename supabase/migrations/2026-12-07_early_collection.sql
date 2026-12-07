-- The early collection on tuterly.app/early (Ryan, 7 Dec 2026).
--
-- Every video ends with a "Your turn" question. Its answer opens that video's
-- treasure chest, which holds one accessory for Quinn. Before the app is out,
-- unlocked accessories just sit in the collector's collection; when the app
-- launches, signing up with the same email (or entering the claim code) grants
-- every accessory they unlocked, plus the Golden Vault Key for joining early.
--
-- Sign-in is an emailed six-digit code, no passwords. Under-13s sign in with a
-- parent's email, so the code and every email go to the parent (COPPA).
--
-- Lives in the website's Supabase project (next to social_signups), not the app's
-- (tuterly-study). At launch the app reads unlocks from here, by email or claim
-- code, the same way it will read social_signups for the Golden Vault Key.
--
-- Written only by app/api/early/* through the service-role client.
-- Access: RLS on, no policies, so the browser can never read or write these.
--
-- Idempotent. Safe to re-run.

-- One chest per video. The answers live here, on the server, so the page
-- never holds them. item_key is the quinn_items key the app grants at launch
-- (the item itself can be added to quinn_items later).
create table if not exists public.early_chests (
  id          text primary key check (id ~ '^[a-z][a-z0-9-]{1,40}$'),
  video       text not null,                       -- "Multiplying decimals"
  question    text not null,                       -- "0.6 × 0.7"
  answers     text[] not null,                     -- normalised: "0.42"
  hint        text not null,
  item_key    text not null,                       -- quinn_items key
  item_name   text not null,                       -- "Snap camera"
  item_emoji  text not null default '🎁',
  item_line   text,                                -- "For snapping your first question."
  opens_at    timestamptz not null default now(),  -- unlocking in the first 7 days is an early-bird unlock
  live        boolean not null default true,
  created_at  timestamptz not null default now()
);

-- One collector per email (case-insensitive). signer says whose email it is:
-- a student's, or a parent's (a parent signing up, or an under-13's parent).
create table if not exists public.early_collectors (
  id           uuid primary key default gen_random_uuid(),
  email        text not null,
  signer       text not null default 'student' check (signer in ('student', 'parent')),
  under_13     boolean not null default false,
  claim_code   text not null unique,                -- "QUINN-7K3F", typed into the app if the email differs
  verified_at  timestamptz,
  created_at   timestamptz not null default now()
);
create unique index if not exists uq_early_collectors_email on public.early_collectors (lower(email));

-- The emailed sign-in codes (only a hash is kept). Five tries, fifteen minutes.
create table if not exists public.early_login_codes (
  id          uuid primary key default gen_random_uuid(),
  collector_id uuid not null references public.early_collectors(id) on delete cascade,
  code_hash   text not null,
  attempts    int not null default 0,
  expires_at  timestamptz not null,
  used_at     timestamptz,
  created_at  timestamptz not null default now()
);
create index if not exists idx_early_login_codes_collector on public.early_login_codes (collector_id, created_at desc);

-- Signed-in browsers: the cookie holds a random token, this holds its hash.
create table if not exists public.early_sessions (
  token_hash   text primary key,
  collector_id uuid not null references public.early_collectors(id) on delete cascade,
  created_at   timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

-- What each collector has unlocked.
create table if not exists public.early_unlocks (
  collector_id uuid not null references public.early_collectors(id) on delete cascade,
  chest_id     text not null references public.early_chests(id),
  early_bird   boolean not null default false,
  unlocked_at  timestamptz not null default now(),
  granted_at   timestamptz,                          -- set when the app hands the item over
  primary key (collector_id, chest_id)
);

alter table public.early_chests enable row level security;
alter table public.early_collectors enable row level security;
alter table public.early_login_codes enable row level security;
alter table public.early_sessions enable row level security;
alter table public.early_unlocks enable row level security;
revoke all on public.early_chests, public.early_collectors, public.early_login_codes, public.early_sessions, public.early_unlocks from anon, authenticated;

-- The first chest: the decimals video.
insert into public.early_chests (id, video, question, answers, hint, item_key, item_name, item_emoji, item_line, opens_at)
values ('decimals', 'Multiplying decimals', '0.6 × 0.7', array['0.42'],
        'Multiply 6 × 7 first, then count the digits after the points: 1 + 1 = 2.',
        'snap_camera', 'Snap camera', '📸', 'For snapping your first question.', '2026-12-07T00:00:00Z')
on conflict (id) do nothing;
