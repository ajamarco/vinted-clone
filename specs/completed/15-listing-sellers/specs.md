# Spec 15: Listing sellers

## Goal

Every listing has a seller. Today the 30 seed listings have `seller_id = null`.
Link them to five demo seller accounts, then make `listings.seller_id` required
so a listing can never be saved without a seller again.

This is a small, database-only spec. It does not change any screen.

## Depends on

- Spec 13: the `public.listings` table and its `seller_id` column.
- Spec 14: every account has a `public.profiles` row (created by the
  `on_auth_user_created` trigger).

## Approved decisions

1. The demo sellers are five accounts the user already created in the Supabase
   dashboard: `example-acc01@gmail.com` to `example-acc05@gmail.com`. Their
   profiles already exist (`Member xxxxxx` names). This spec does not create
   accounts and does not use the `service_role` key.
2. The 30 listings are split evenly across the five sellers: 6 each. Listings are
   ordered by `listings.id` and dealt out in turn (1st to acc01, 2nd to acc02, …,
   5th to acc05, 6th to acc01 again, and so on), so the result is the same every
   time.
3. `listings.seller_id` becomes `not null` in the same migration, right after the
   assignment.
4. The foreign key stays as it is (`on delete set null`). Changing it to
   `cascade`, and everything about deleting or banning a seller, is the next
   piece of work, not this one.
5. The seller profiles keep their default `Member xxxxxx` names. Renaming them is
   not part of this spec.

## Scope

In scope:

- One migration that assigns the seed listings to the five sellers and makes
  `seller_id` `not null`.
- Live verification of the result.
- Updating the docs.

Out of scope:

- Creating accounts or profiles, or renaming display names.
- `on delete cascade`, ban handling, and deleting Storage files when an account
  is deleted.
- The policy renames and the `ListingCard` type from `docs/backlog.md`.
- Showing the seller on the listing card or any other screen.
- Any change to application code, components, or `lib/`.

## Migration

Add one migration in `supabase/migrations/`, named with a timestamp after the
existing ones (latest: `20261226144302_create_profile_on_sign_up.sql`), and apply
it with the same approach as specs 13 and 14: the committed file and the applied
migration must match. Do not edit the applied migrations from specs 12 to 14.

The migration does these steps, in order:

1. **Check the sellers exist.** Look up the five accounts by email in
   `auth.users`, and join to `public.profiles`. If fewer than five are found with
   a profile, raise an exception with a clear message ("expected five demo seller
   accounts example-acc01 to example-acc05, found N"). Nothing is changed in that
   case. This keeps a fresh project from failing with an unclear `not null` error.
2. **Assign.** For listings where `seller_id is null`, set `seller_id` to the
   seller picked by the rule in decision 2: position `((row_number − 1) mod 5)`
   in the sellers ordered by email. Only rows with `seller_id is null` are
   touched, so re-running never moves a listing that already has a seller.
3. **Require it.** `alter table public.listings alter column seller_id set not
null`.

Notes:

- The migration may hardcode the five email addresses; it must not hardcode
  user ids, because ids differ between projects.
- The existing RLS policies are not changed. Owners can still only write their
  own listings.
- `not null` with `on delete set null` means deleting a profile that still has
  listings now fails with a not-null violation, instead of orphaning the
  listings. That is wanted for now, and the next spec changes the foreign key.
  The five demo accounts cannot be deleted until then.
- Run the security advisors after the migration and fix every warning this work
  introduces.

## TypeScript types

Regenerate `types/database.ts` after the migration. `seller_id` changes from
`string | null` to `string` in the `listings` row type. Commit the regenerated
file. Do not edit it by hand, and do not add `any`, `unknown as`, or non-null
assertions.

If a type, query, or test that reads `seller_id` stops compiling because of the
change, fix it. Today nothing in the app reads `seller_id`.

## Tests

No application code changes, so no new unit tests. Do not test SQL strings. The
behaviour is verified against the real Supabase project below, and the existing
suite must still pass.

## Verification

Run all project checks:

```text
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
```

Also verify in the live Supabase project:

1. Before the migration, record the listing counts: 30 listings, 0 with a
   seller (when this spec was written).
2. After the migration, no listing has a null `seller_id`, and each of the five
   sellers owns exactly 6 listings.
3. The assignment follows decision 2: ordered by `id`, the first listing belongs
   to acc01, the second to acc02, and so on.
4. `listings.seller_id` is `not null` (check `information_schema.columns`), and
   inserting a listing without a seller inside a rolled-back transaction fails.
5. Re-running the assignment statement changes no rows.
6. The home page still shows the 10 featured listings, with images, from the
   production build.
7. The security advisor reports no new issue.

## Success criteria

The spec is accepted only when:

1. All 30 listings have a seller, 6 for each of the five demo accounts.
2. `listings.seller_id` is required.
3. The home page and every other screen behave exactly as before.
4. The migration is committed, matches what is applied, and fails with a clear
   message in a project where the demo accounts do not exist.
5. `types/database.ts` is regenerated and committed.
6. Typecheck, lint, formatting, tests, build, and the advisor check pass.
7. `docs/project-progress.md` records the implementation, and the "Spec 15" item
   in "Known gaps / next steps" is updated to say what is done and what is left.
8. Only after user acceptance, the folder moves to
   `specs/completed/15-listing-sellers`.

## Follow-up specs

- Spec 16: deleting sellers. Change the foreign key to `on delete cascade`,
  decide what a ban does to listings, and decide how Storage files are removed
  when an account is deleted.
- The policy renames and the `ListingCard` type from `docs/backlog.md`.
- Profile editor, so a seller can change their display name.
- Create/edit listing form.
