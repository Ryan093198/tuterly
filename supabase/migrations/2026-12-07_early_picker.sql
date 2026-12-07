-- tuterly.app/early, part 2 (Ryan, 7 Dec 2026): one link for every video.
--  * cover: the video's TikTok cover (a path under public/), so students recognise their video.
--  * an answer belongs to exactly one chest: a typed answer is matched against every live chest,
--    so two chests sharing an answer would be ambiguous. The trigger refuses that.
--  * early_attempts: every answer typed, normalised, with no link to who typed it, so we can see
--    what people get wrong (for the "wrong answer" videos). Text that isn't a number is not kept.
-- Idempotent. Safe to re-run.

alter table public.early_chests add column if not exists cover text;
update public.early_chests set cover = '/global/early/decimals.jpg' where id = 'decimals' and cover is null;

create or replace function public.early_chests_unique_answers() returns trigger
language plpgsql as $$
begin
  if exists (select 1 from public.early_chests c where c.id <> new.id and c.answers && new.answers) then
    raise exception 'Another chest already uses one of these answers: %', new.answers;
  end if;
  return new;
end $$;
drop trigger if exists early_chests_unique_answers on public.early_chests;
create trigger early_chests_unique_answers before insert or update of answers on public.early_chests
  for each row execute function public.early_chests_unique_answers();

create table if not exists public.early_attempts (
  id          bigserial primary key,
  chest_id    text references public.early_chests(id),   -- the chest it opened, or the one they had picked
  answer      text not null,                              -- normalised, numbers only ('[text]' otherwise)
  right_answer boolean not null,
  created_at  timestamptz not null default now()
);
create index if not exists idx_early_attempts_chest on public.early_attempts (chest_id, created_at desc);
alter table public.early_attempts enable row level security;
revoke all on public.early_attempts from anon, authenticated;
