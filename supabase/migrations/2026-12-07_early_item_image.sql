-- An item can have a drawing (shown on /early in place of its emoji). High-five gloves is the first.
alter table public.early_chests add column if not exists item_image text;
update public.early_chests set item_image = '/global/early/items/high-five-gloves.svg' where id = 'times-five' and item_image is null;
