-- Spec 27: mandatory brand and size, an optional material, parcel sizes, and
-- example values for the sample listings.

create table public.parcel_sizes (
  id bigint generated always as identity primary key,
  name text not null unique,
  hint text not null,
  position integer not null unique,
  created_at timestamptz not null default now()
);

alter table public.parcel_sizes enable row level security;

create policy "Parcel sizes are readable by everyone"
  on public.parcel_sizes
  for select
  to anon, authenticated
  using (true);

revoke all on public.parcel_sizes from anon, authenticated;
grant select on public.parcel_sizes to anon, authenticated;

insert into public.parcel_sizes (name, hint, position) values
  ('Small', 'Fits a T-shirt or a paperback book', 1),
  ('Medium', 'Fits a pair of shoes or a hoodie', 2),
  ('Large', 'Fits a winter coat or a duvet cover', 3),
  ('Extra large', 'Fits bulky items, such as a large rug', 4);

alter table public.listings
  alter column brand set not null,
  alter column size set not null,
  add column material text,
  add constraint listings_material_length_check
    check (char_length(material) between 1 and 50),
  add constraint listings_material_trimmed_check
    check (material = btrim(material)),
  add column parcel_size_id bigint
    references public.parcel_sizes (id) on delete restrict;

create index listings_parcel_size_id_idx
  on public.listings (parcel_size_id);

grant insert (material, parcel_size_id), update (material, parcel_size_id)
  on public.listings to authenticated;

update public.listings as listing
set
  material = coalesce(listing.material, sample.material),
  parcel_size_id = coalesce(listing.parcel_size_id, parcel.id)
from (
  values
    (1, 'Floral Midi Dress', 'Viscose', 'Small'),
    (2, 'Linen Blazer — Cream', 'Linen', 'Medium'),
    (3, 'Curve Wide-Leg Jeans', 'Denim', 'Medium'),
    (4, 'Ribbed Crop Top', 'Cotton', 'Small'),
    (5, 'Silk Blouse', 'Silk', 'Small'),
    (6, '501 Jeans — Stonewash', 'Denim', 'Medium'),
    (7, 'Tech Fleece Hoodie', 'Cotton blend', 'Medium'),
    (8, 'Oxford Shirt', 'Cotton', 'Small'),
    (9, 'Track Jacket', 'Polyester', 'Medium'),
    (10, 'Slim Chinos — Navy', 'Cotton', 'Medium'),
    (11, 'Classic Check Scarf', 'Wool', 'Small'),
    (12, 'Leather Crossbody Bag', 'Leather', 'Medium'),
    (13, 'Floral Midi Dress', 'Polyester', 'Small'),
    (14, 'Girls Party Dress', 'Polyester', 'Small'),
    (15, 'Kids Trainers — White', 'Leather', 'Medium'),
    (16, 'Boys Puffer Jacket', 'Nylon', 'Large'),
    (17, 'Knitted Throw Blanket', 'Wool', 'Large'),
    (18, 'Ceramic Vase Set', 'Ceramic', 'Large'),
    (19, 'Linen Duvet Cover', 'Linen', 'Large'),
    (20, 'WH-1000XM4 Headphones', null, 'Medium'),
    (21, 'AirPods (3rd Gen)', null, 'Small'),
    (22, 'Kindle Paperwhite 11th Gen', null, 'Small'),
    (23, 'Eras Tour Vinyl LP', null, 'Medium'),
    (24, 'PlayStation 5 DualSense Controller', null, 'Small'),
    (25, 'Architecture Skyline Set', null, 'Medium'),
    (26, 'Watercolour Set', null, 'Small'),
    (27, 'Vintage OneStep Camera', null, 'Medium'),
    (28, 'Beginner''s Knitting Starter Kit', null, 'Medium'),
    (29, 'Running Shorts', 'Polyester', 'Small'),
    (30, 'TPE Yoga Mat', 'TPE', 'Large')
) as sample (id, title, material, parcel_size)
join public.parcel_sizes as parcel on parcel.name = sample.parcel_size
where listing.id = sample.id
  and listing.title = sample.title;

update public.listings
set parcel_size_id =
  (select id from public.parcel_sizes where name = 'Medium')
where parcel_size_id is null;

alter table public.listings
  alter column parcel_size_id set not null;
