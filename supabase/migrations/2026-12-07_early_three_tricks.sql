-- Three earlier videos get chests too, for the three-tricks TikTok slideshow ("solve all 3, unlock 3 secret items").
-- Each question is that video's "Your turn": 92² = 8464, 452 × 11 = 4972, 8% of 300 = 24. Idempotent.
insert into public.early_chests (id, video, question, answers, hint, item_key, item_name, item_emoji, item_line, item_image, opens_at, cover) values
  ('vip-squares', 'Square numbers in the 90s', '92²', array['8464'],
   '92 is 8 away from 100. Take 8 off 92 for the start, then 8 × 8 for the end.',
   'vip_shades', 'VIP shades', '😎', 'For getting into the VIP room of the 90s.', '/global/early/items/vip-shades.svg', now(), '/global/early/vip-squares.jpg'),
  ('times-eleven-3digit', 'A 3-digit number × 11', '452 × 11', array['4972'],
   'Keep the 4 and the 2 on the ends. In the middle: 4 + 5, then 5 + 2.',
   'number_11_jersey', 'Number 11 jersey', '👕', 'For every × 11 you do in your head.', '/global/early/items/number-11-jersey.svg', now(), '/global/early/times-eleven-3digit.jpg'),
  ('percent-portal', 'The % sign hides two zeros', '8% of 300', array['24'],
   'Cross the two zeros off 300, then times what is left by 8.',
   'bubble_helmet', 'Bubble helmet', '🫧', 'For diving through the % sign''s zeros.', '/global/early/items/bubble-helmet.svg', now(), '/global/early/percent-portal.jpg')
on conflict (id) do nothing;
