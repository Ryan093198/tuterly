-- Social sign-ups: the early-access list from tuterly.app (the TikTok and
-- Instagram audience), kept apart from the Australian study_waitlist.
--
-- Written by app/api/social-signup/route.js through the service-role client,
-- after the honeypot + per-IP rate limit in lib/public-form-guard.js. No email
-- is sent on sign-up; anything sent to this list needs Ryan's OK first.
--
-- Access: RLS on, no policies, so the browser can never read or write it.
-- One row per email (case-insensitive); a repeat sign-up is a no-op.
--
-- Idempotent. Safe to re-run.

create table if not exists public.social_signups (
  id           uuid primary key default gen_random_uuid(),
  email        text not null,
  role         text not null default 'student'
                 check (role in ('student', 'parent')),
  source_page  text,
  created_at   timestamptz not null default now()
);

create unique index if not exists uq_social_signups_email
  on public.social_signups (lower(email));

create index if not exists idx_social_signups_created
  on public.social_signups (created_at desc);

alter table public.social_signups enable row level security;

-- Deliberately no policies: default-deny for anon and authenticated.
revoke all on public.social_signups from anon, authenticated;
