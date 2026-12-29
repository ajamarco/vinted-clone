create table public.categories (
  id bigint generated always as identity primary key,
  name text not null unique,
  slug text not null unique,
  position integer not null unique,
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;

create policy "Categories are readable by everyone"
  on public.categories
  for select
  to anon, authenticated
  using (true);

grant select on public.categories to anon, authenticated;

insert into public.categories (name, slug, position) values
  ('Women', 'women', 1),
  ('Men', 'men', 2),
  ('Designer', 'designer', 3),
  ('Kids', 'kids', 4),
  ('Home', 'home', 5),
  ('Electronics', 'electronics', 6),
  ('Entertainment', 'entertainment', 7),
  ('Hobbies & collectables', 'hobbies-and-collectables', 8),
  ('Sports', 'sports', 9);
