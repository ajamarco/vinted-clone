alter policy "Active listings are publicly readable"
on public.listings
to anon;

alter policy "Sellers can read their listings"
on public.listings
to authenticated
using (
  status = 'active'
  or seller_id = (select auth.uid())
);

alter policy "Images for active listings are publicly readable"
on public.listing_images
to anon;

alter policy "Sellers can read their listing images"
on public.listing_images
to authenticated
using (
  exists (
    select 1
    from public.listings
    where listings.id = listing_images.listing_id
      and (
        listings.status = 'active'
        or listings.seller_id = (select auth.uid())
      )
  )
);
