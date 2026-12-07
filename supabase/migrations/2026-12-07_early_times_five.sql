-- The second chest on tuterly.app/early: the ×5 video (halve it, add a zero).
-- Its "Your turn" question is 86 × 5 = 430. The item is High-five gloves, for the × 5.
-- video_url is added once the clip is posted. Idempotent.
insert into public.early_chests (id, video, question, answers, hint, item_key, item_name, item_emoji, item_line, opens_at, cover)
values ('times-five', 'Times by 5 in your head', '86 × 5', array['430'],
        'Halve 86 first, then add a zero on the end.',
        'high_five_gloves', 'High-five gloves', '✋', 'For high-fiving every × 5 you get right.', now(), '/global/early/times-five.jpg')
on conflict (id) do nothing;
