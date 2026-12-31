-- Spec 20: a random public code for each listing, used in its address so that
-- items cannot be walked through by counting.

-- The default is volatile, so each existing row gets its own code.
alter table public.listings
  add column public_id text not null
    default substr(replace(gen_random_uuid()::text, '-', ''), 1, 12),
  add constraint listings_public_id_unique unique (public_id),
  add constraint listings_public_id_check
    check (public_id ~ '^[0-9a-f]{12}$');

-- Sellers must not choose or change a code, so writing is granted per column.
-- A new listings column must be granted here too before sellers can write it.
revoke insert, update on public.listings from authenticated;
grant insert (
  seller_id, category_id, title, description, brand, size, price_cents,
  condition, status, badge, is_featured, created_at, updated_at
), update (
  seller_id, category_id, title, description, brand, size, price_cents,
  condition, status, badge, is_featured, created_at, updated_at
) on public.listings to authenticated;
