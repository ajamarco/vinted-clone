create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.set_updated_at() from public;
revoke all on function public.set_updated_at() from anon;
revoke all on function public.set_updated_at() from authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null
    constraint profiles_display_name_length_check
      check (char_length(display_name) between 2 and 50)
    constraint profiles_display_name_trimmed_check
      check (display_name = btrim(display_name)),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.listings (
  id bigint generated always as identity primary key,
  seller_id uuid references public.profiles(id) on delete set null,
  category_id bigint not null
    references public.categories(id) on delete restrict,
  title text not null
    constraint listings_title_length_check
      check (char_length(title) between 1 and 120)
    constraint listings_title_trimmed_check
      check (title = btrim(title)),
  description text not null
    constraint listings_description_length_check
      check (char_length(description) between 1 and 2000)
    constraint listings_description_trimmed_check
      check (description = btrim(description)),
  brand text
    constraint listings_brand_length_check
      check (brand is null or char_length(brand) between 1 and 80)
    constraint listings_brand_trimmed_check
      check (brand is null or brand = btrim(brand)),
  size text
    constraint listings_size_length_check
      check (size is null or char_length(size) between 1 and 40)
    constraint listings_size_trimmed_check
      check (size is null or size = btrim(size)),
  price_cents bigint not null
    constraint listings_price_cents_check
      check (price_cents between 1 and 100000000),
  condition text not null
    constraint listings_condition_check
      check (condition in ('New with tags', 'Like new', 'Very good', 'Good')),
  status text not null default 'draft'
    constraint listings_status_check
      check (status in ('draft', 'active', 'sold')),
  badge text
    constraint listings_badge_check
      check (badge is null or badge in ('new', 'sale')),
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.listing_images (
  id bigint generated always as identity primary key,
  listing_id bigint not null
    references public.listings(id) on delete cascade,
  storage_path text not null
    constraint listing_images_storage_path_length_check
      check (char_length(storage_path) between 1 and 500)
    constraint listing_images_storage_path_trimmed_check
      check (storage_path = btrim(storage_path)),
  alt_text text
    constraint listing_images_alt_text_length_check
      check (alt_text is null or char_length(alt_text) <= 200)
    constraint listing_images_alt_text_trimmed_check
      check (alt_text is null or alt_text = btrim(alt_text)),
  position integer not null
    constraint listing_images_position_check
      check (position >= 0),
  created_at timestamptz not null default now(),
  constraint listing_images_listing_position_unique
    unique (listing_id, position)
);

create trigger profiles_set_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

create trigger listings_set_updated_at
before update on public.listings
for each row
execute function public.set_updated_at();

create index listings_seller_id_idx on public.listings (seller_id);
create index listings_category_id_idx on public.listings (category_id);
create index listings_featured_feed_idx
  on public.listings (created_at desc, id desc)
  where status = 'active' and is_featured = true;
create index listing_images_listing_id_idx
  on public.listing_images (listing_id);

alter table public.profiles enable row level security;
alter table public.profiles force row level security;
alter table public.listings enable row level security;
alter table public.listings force row level security;
alter table public.listing_images enable row level security;
alter table public.listing_images force row level security;

create policy "Profiles are publicly readable"
on public.profiles
for select
to anon, authenticated
using (true);

create policy "Users can create their profile"
on public.profiles
for insert
to authenticated
with check (id = (select auth.uid()));

create policy "Users can update their profile"
on public.profiles
for update
to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

create policy "Users can delete their profile"
on public.profiles
for delete
to authenticated
using (id = (select auth.uid()));

create policy "Active listings are publicly readable"
on public.listings
for select
to anon, authenticated
using (status = 'active');

create policy "Sellers can read their listings"
on public.listings
for select
to authenticated
using (seller_id = (select auth.uid()));

create policy "Sellers can create listings"
on public.listings
for insert
to authenticated
with check (seller_id = (select auth.uid()));

create policy "Sellers can update their listings"
on public.listings
for update
to authenticated
using (seller_id = (select auth.uid()))
with check (seller_id = (select auth.uid()));

create policy "Sellers can delete their listings"
on public.listings
for delete
to authenticated
using (seller_id = (select auth.uid()));

create policy "Images for active listings are publicly readable"
on public.listing_images
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.listings
    where listings.id = listing_images.listing_id
      and listings.status = 'active'
  )
);

create policy "Sellers can read their listing images"
on public.listing_images
for select
to authenticated
using (
  exists (
    select 1
    from public.listings
    where listings.id = listing_images.listing_id
      and listings.seller_id = (select auth.uid())
  )
);

create policy "Sellers can create listing images"
on public.listing_images
for insert
to authenticated
with check (
  exists (
    select 1
    from public.listings
    where listings.id = listing_id
      and listings.seller_id = (select auth.uid())
  )
);

create policy "Sellers can update their listing images"
on public.listing_images
for update
to authenticated
using (
  exists (
    select 1
    from public.listings
    where listings.id = listing_images.listing_id
      and listings.seller_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.listings
    where listings.id = listing_images.listing_id
      and listings.seller_id = (select auth.uid())
  )
);

create policy "Sellers can delete their listing images"
on public.listing_images
for delete
to authenticated
using (
  exists (
    select 1
    from public.listings
    where listings.id = listing_images.listing_id
      and listings.seller_id = (select auth.uid())
  )
);

grant select on public.profiles to anon, authenticated;
grant insert, update, delete on public.profiles to authenticated;

grant select on public.listings to anon, authenticated;
grant insert, update, delete on public.listings to authenticated;

grant select on public.listing_images to anon, authenticated;
grant insert, update, delete on public.listing_images to authenticated;

grant usage, select on sequence public.listings_id_seq to authenticated;
grant usage, select on sequence public.listing_images_id_seq to authenticated;

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'listing-images',
  'listing-images',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp']::text[]
);

create policy "Users can read their listing images"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'listing-images'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

create policy "Users can upload to their listing image folder"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'listing-images'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

create policy "Users can replace their listing images"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'listing-images'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
)
with check (
  bucket_id = 'listing-images'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

create policy "Users can delete their listing images"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'listing-images'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

create temporary table listing_seed (
  legacy_id integer primary key,
  category_position integer not null,
  brand text not null,
  title text not null,
  price_cents bigint not null,
  condition text not null,
  size text not null,
  badge text,
  is_featured boolean not null
) on commit drop;

insert into listing_seed (
  legacy_id,
  category_position,
  brand,
  title,
  price_cents,
  condition,
  size,
  badge,
  is_featured
)
values
  (1, 1, 'Zara', 'Floral Midi Dress', 1800, 'Like new', 'UK 12', null, true),
  (2, 1, 'H&M', 'Linen Blazer — Cream', 1250, 'Very good', 'UK 14', null, false),
  (3, 1, 'ASOS', 'Curve Wide-Leg Jeans', 999, 'Good', 'UK 18', 'sale', false),
  (4, 1, 'Topshop', 'Ribbed Crop Top', 500, 'New with tags', 'UK 8', 'new', true),
  (5, 1, '& Other Stories', 'Silk Blouse', 2200, 'Like new', 'UK 10', null, false),
  (6, 2, 'Levi''s', '501 Jeans — Stonewash', 2700, 'Very good', 'W32 L32', null, false),
  (7, 2, 'Nike', 'Tech Fleece Hoodie', 3500, 'Like new', 'UK L', 'sale', true),
  (8, 2, 'Ralph Lauren', 'Oxford Shirt', 1999, 'Good', 'UK M', null, false),
  (9, 2, 'Adidas Originals', 'Track Jacket', 2800, 'New with tags', 'UK XL', 'new', false),
  (10, 2, 'ASOS', 'Slim Chinos — Navy', 1100, 'Very good', 'W30 L30', null, true),
  (11, 3, 'Burberry', 'Classic Check Scarf', 12000, 'Very good', 'One Size', 'sale', false),
  (12, 3, 'Coach', 'Leather Crossbody Bag', 8900, 'Good', 'One Size', null, false),
  (13, 3, 'Ted Baker', 'Floral Midi Dress', 5500, 'Like new', 'UK 10', null, true),
  (14, 4, 'Next', 'Girls Party Dress', 600, 'Very good', 'Age 5–6', null, false),
  (15, 4, 'Nike', 'Kids Trainers — White', 1400, 'Good', 'UK 3', 'sale', false),
  (16, 4, 'John Lewis', 'Boys Puffer Jacket', 1800, 'Like new', 'Age 8–9', null, false),
  (17, 5, 'IKEA', 'Knitted Throw Blanket', 1200, 'Like new', '130×170cm', null, true),
  (18, 5, 'Habitat', 'Ceramic Vase Set', 850, 'Very good', 'H 24cm', null, false),
  (19, 5, 'Dunelm', 'Linen Duvet Cover', 1999, 'Good', 'King', null, false),
  (20, 6, 'Sony', 'WH-1000XM4 Headphones', 8900, 'Very good', 'One Size', 'sale', true),
  (21, 6, 'Apple', 'AirPods (3rd Gen)', 5500, 'Good', 'One Size', null, false),
  (22, 6, 'Amazon', 'Kindle Paperwhite 11th Gen', 4900, 'Like new', 'One Size', null, false),
  (23, 7, 'Taylor Swift', 'Eras Tour Vinyl LP', 2200, 'Like new', '12" LP', null, true),
  (24, 7, 'Sony', 'PlayStation 5 DualSense Controller', 2800, 'Very good', 'One Size', null, false),
  (25, 7, 'LEGO', 'Architecture Skyline Set', 3500, 'New with tags', 'Ages 12+', 'new', false),
  (26, 8, 'Winsor & Newton', 'Watercolour Set', 1400, 'New with tags', '24 colours', 'new', true),
  (27, 8, 'Polaroid', 'Vintage OneStep Camera', 4500, 'Good', 'One Size', 'sale', false),
  (28, 8, 'Unbranded', 'Beginner''s Knitting Starter Kit', 900, 'Like new', 'One Size', null, false),
  (29, 9, 'Under Armour', 'Running Shorts', 800, 'Very good', 'UK S', null, true),
  (30, 9, 'Decathlon', 'TPE Yoga Mat', 1200, 'New with tags', '183×61cm', 'new', false);

insert into public.listings (
  category_id,
  title,
  description,
  brand,
  size,
  price_cents,
  condition,
  status,
  badge,
  is_featured
)
select
  categories.id,
  listing_seed.title,
  concat(
    listing_seed.brand,
    ' ',
    listing_seed.title,
    ' in ',
    lower(listing_seed.condition),
    ' condition. Size: ',
    listing_seed.size,
    '.'
  ),
  listing_seed.brand,
  listing_seed.size,
  listing_seed.price_cents,
  listing_seed.condition,
  'active',
  listing_seed.badge,
  listing_seed.is_featured
from listing_seed
join public.categories
  on categories.position = listing_seed.category_position
order by listing_seed.legacy_id;

insert into public.listing_images (
  listing_id,
  storage_path,
  alt_text,
  position
)
select
  listings.id,
  'seed/image001.webp',
  listings.title,
  0
from public.listings as listings
join listing_seed
  on listings.title = listing_seed.title
  and listings.brand = listing_seed.brand
  and listings.size = listing_seed.size
  and listings.price_cents = listing_seed.price_cents;
