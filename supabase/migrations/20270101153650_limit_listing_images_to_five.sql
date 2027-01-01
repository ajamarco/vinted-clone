-- A listing has at most 5 photos (spec 23). Each position can already be used
-- only once per listing, so limiting positions to 0-4 limits the count.
alter table public.listing_images
  drop constraint listing_images_position_check,
  add constraint listing_images_position_check check (position between 0 and 4);
