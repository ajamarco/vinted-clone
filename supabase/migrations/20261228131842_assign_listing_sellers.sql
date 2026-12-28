-- Spec 15: link the seed listings to the five demo sellers and require a seller.

do $$
declare
  seller_count integer;
begin
  select count(*)
    into seller_count
    from auth.users as u
    join public.profiles as p on p.id = u.id
    where u.email in (
      'example-acc01@gmail.com',
      'example-acc02@gmail.com',
      'example-acc03@gmail.com',
      'example-acc04@gmail.com',
      'example-acc05@gmail.com'
    );

  if seller_count <> 5 then
    raise exception
      'expected five demo seller accounts example-acc01 to example-acc05 with profiles, found %',
      seller_count;
  end if;
end
$$;

-- Deal the listings without a seller out to the sellers in turn, in id order.
update public.listings as l
set seller_id = s.id
from (
  select id, row_number() over (order by id) - 1 as position
  from public.listings
  where seller_id is null
) as n
join (
  select p.id, row_number() over (order by u.email) - 1 as position
  from auth.users as u
  join public.profiles as p on p.id = u.id
  where u.email in (
    'example-acc01@gmail.com',
    'example-acc02@gmail.com',
    'example-acc03@gmail.com',
    'example-acc04@gmail.com',
    'example-acc05@gmail.com'
  )
) as s on s.position = n.position % 5
where l.id = n.id;

alter table public.listings alter column seller_id set not null;
