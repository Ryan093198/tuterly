-- tuterly.app/early: each chest links to its TikTok clip (the cover, the "watch" links).
alter table public.early_chests add column if not exists video_url text;
update public.early_chests set video_url = 'https://www.tiktok.com/@tuterly/video/7716338997517225217' where id = 'decimals' and video_url is null;
