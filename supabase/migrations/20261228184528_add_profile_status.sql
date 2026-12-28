-- Spec 16: profile status. A profile can be active, suspended or deleted.
-- Only listings from active sellers are public. Nothing is deleted.

alter table public.profiles
  add column status text not null default 'active',
  add column deleted_at timestamptz,
  add constraint profiles_status_check
    check (status in ('active', 'suspended', 'deleted')),
  add constraint profiles_deleted_at_check
    check ((status = 'deleted') = (deleted_at is not null));

-- Grants on profiles are per column, so the new columns start with none.
-- The read policies below look at status, so visitors and signed-in users need
-- to read it. deleted_at stays private. Users may only update their display
-- name, so nobody can change their own status.
grant select (status) on public.profiles to anon, authenticated;
revoke update on public.profiles from authenticated;
grant update (display_name) on public.profiles to authenticated;

-- Listings: only active listings of active sellers are public.
alter policy "Active listings are publicly readable"
  on public.listings
  rename to "Active listings of active sellers are publicly readable";

alter policy "Active listings of active sellers are publicly readable"
  on public.listings
  using (
    status = 'active'
    and exists (
      select 1
      from public.profiles as p
      where p.id = listings.seller_id
        and p.status = 'active'
    )
  );

alter policy "Sellers can read their listings"
  on public.listings
  rename to "Active listings of active sellers, or your own, are readable";

alter policy "Active listings of active sellers, or your own, are readable"
  on public.listings
  using (
    (
      status = 'active'
      and exists (
        select 1
        from public.profiles as p
        where p.id = listings.seller_id
          and p.status = 'active'
      )
    )
    or seller_id = (select auth.uid())
  );

-- Listing images read listings through an exists subquery, which already
-- follows the listing policies above. Only the names change.
alter policy "Images for active listings are publicly readable"
  on public.listing_images
  rename to "Images of active listings of active sellers are publicly readable";

alter policy "Sellers can read their listing images"
  on public.listing_images
  rename to "Images of active listings of active sellers, or your own, are readable";

-- Never remove a seller's listings by deleting a profile or login.
alter table public.listings
  drop constraint listings_seller_id_fkey,
  add constraint listings_seller_id_fkey
    foreign key (seller_id) references public.profiles (id) on delete restrict;
