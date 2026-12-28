-- Spec 16 follow-up: the table-level select grant on profiles also covered the
-- new deleted_at column. Replace it with a list of columns, so deleted_at stays
-- private. The app does not read profiles directly.
revoke select on public.profiles from anon, authenticated;
grant select (id, display_name, created_at, updated_at, status)
  on public.profiles to anon, authenticated;
