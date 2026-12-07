-- The third chest on tuterly.app/early: the squares-ending-in-5 video (front digit × the next number up, then stick 25 on).
-- Its "Your turn" question is 75² = 5625. The item is Squared specs, square glasses for squaring.
-- video_url is added once the clip is posted. Idempotent.
insert into public.early_chests (id, video, question, answers, hint, item_key, item_name, item_emoji, item_line, item_image, opens_at, cover)
values ('squares-five', 'Square numbers ending in 5', '75²', array['5625'],
        'Times 7 by the next number up, then stick 25 on the end.',
        'squared_specs', 'Squared specs', '🤓', 'For squaring anything ending in 5.', '/global/early/items/squared-specs.svg', now(), '/global/early/squares-five.jpg')
on conflict (id) do nothing;
