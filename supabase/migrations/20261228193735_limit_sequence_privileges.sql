-- A new database can grant update on new sequences by default; the live one does
-- not. State it, so a rebuild matches. Changes nothing where it is not granted.
revoke update on sequence
  public.categories_id_seq,
  public.listings_id_seq,
  public.listing_images_id_seq
from anon, authenticated, service_role;
