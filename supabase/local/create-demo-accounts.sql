-- LOCAL DATABASE ONLY. Never run this on a hosted project.
--
-- The assign_listing_sellers migration needs these five accounts. They have no
-- password, so nobody can sign in with them. The sign-up trigger creates their
-- profiles.
insert into auth.users (id, email)
select gen_random_uuid(), 'example-acc0' || n || '@gmail.com'
from generate_series(1, 5) as n;
