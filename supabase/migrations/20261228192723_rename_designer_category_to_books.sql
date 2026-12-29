-- The category was renamed by hand in the dashboard (spec 12). Record it, so a
-- rebuilt database matches. Changes nothing where the row is already Books.
update public.categories
set name = 'Books', slug = 'books'
where slug = 'designer';
