-- Spec 21: up to 5 free-text tags on each listing, tags for the sample listings,
-- and no more seller writes to is_featured and badge.

-- A check constraint cannot look at each item of an array by itself.
create function public.is_valid_listing_tags(tags text[])
returns boolean
language sql
immutable
set search_path = ''
as $$
  select cardinality(tags) <= 5
    and coalesce(array_ndims(tags), 1) = 1
    and not exists (
      select 1 from unnest(tags) as tag
      where tag is null
        or char_length(tag) not between 1 and 15
        or tag <> btrim(tag)
        or tag ~ '[[:cntrl:]]'
    )
    and cardinality(tags) =
      (select count(distinct lower(tag)) from unnest(tags) as tag)
$$;

-- Writing a listing runs the function, so the writing roles need execute.
revoke all on function public.is_valid_listing_tags(text[])
  from public, anon, authenticated, service_role;
grant execute on function public.is_valid_listing_tags(text[])
  to authenticated, service_role;

alter table public.listings
  add column tags text[] not null default '{}',
  add constraint listings_tags_check
    check (public.is_valid_listing_tags(tags));

grant insert (tags), update (tags) on public.listings to authenticated;

-- Only the team decides what is featured or badged.
revoke insert (is_featured, badge), update (is_featured, badge)
  on public.listings from authenticated;

update public.listings as listing
set tags = sample.tags
from (
  values
    (1, 'Floral Midi Dress', array['floral', 'summer', 'midi']),
    (2, 'Linen Blazer — Cream', array['linen', 'cream', 'smart casual']),
    (3, 'Curve Wide-Leg Jeans', array['denim', 'wide leg', 'curve']),
    (4, 'Ribbed Crop Top', array['ribbed', 'crop top']),
    (5, 'Silk Blouse', array['silk', 'office']),
    (6, '501 Jeans — Stonewash', array['Levi''s', '501', 'denim', 'stonewash']),
    (7, 'Tech Fleece Hoodie', array['Nike', 'tech fleece', 'streetwear']),
    (8, 'Oxford Shirt', array['cotton', 'preppy']),
    (9, 'Track Jacket', array['Adidas', 'sportswear', 'retro']),
    (10, 'Slim Chinos — Navy', array['navy', 'slim fit']),
    (11, 'Classic Check Scarf', array['Burberry', 'check', 'winter']),
    (12, 'Leather Crossbody Bag', array['leather', 'crossbody']),
    (13, 'Floral Midi Dress', array['floral', 'wedding guest']),
    (14, 'Girls Party Dress', array['kids', 'party']),
    (15, 'Kids Trainers — White', array['Nike', 'kids', 'white']),
    (16, 'Boys Puffer Jacket', array['kids', 'puffer', 'winter']),
    (17, 'Knitted Throw Blanket', array['knitted', 'cosy']),
    (18, 'Ceramic Vase Set', array['ceramic', 'home decor']),
    (19, 'Linen Duvet Cover', array['linen', 'bedding']),
    (20, 'WH-1000XM4 Headphones', array['Sony', 'wireless', 'headphones']),
    (21, 'AirPods (3rd Gen)', array['Apple', 'wireless']),
    (22, 'Kindle Paperwhite 11th Gen', array['e-reader']),
    (23, 'Eras Tour Vinyl LP', array['vinyl', 'Taylor Swift', 'music']),
    (24, 'PlayStation 5 DualSense Controller', array['PS5', 'gaming']),
    (25, 'Architecture Skyline Set', array['LEGO', 'brand new']),
    (26, 'Watercolour Set', array['art', 'painting', 'brand new']),
    (27, 'Vintage OneStep Camera',
      array['vintage', 'retro', 'film', 'instant', '80s']),
    (28, 'Beginner''s Knitting Starter Kit',
      array['knitting', 'craft', 'beginner']),
    (29, 'Running Shorts', array['running', 'gym']),
    (30, 'TPE Yoga Mat', array['yoga', 'fitness', 'brand new'])
) as sample (id, title, tags)
where listing.id = sample.id
  and listing.title = sample.title
  and listing.tags = '{}';
