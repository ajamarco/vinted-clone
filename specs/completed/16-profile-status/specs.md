# Spec 16: Profile status

## Goal

Give every profile a status, so an account can be suspended or deleted without
deleting any data, and make the site show listings only from sellers whose
account is `active`.

Today the only way to remove a seller is to delete their account, and with
`listings.seller_id` required (spec 15) that now fails whenever the seller has
listings. A status column replaces "delete everything" with "hide, and keep the
records". Sold listings and their images stay in the database for the records.

This spec supersedes the earlier idea of an `on delete cascade` foreign key.
Nothing is deleted by cascade.

## Depends on

- Spec 13: `profiles`, `listings`, `listing_images`, their RLS policies, and the
  featured listings query.
- Spec 14: every account has a profile (the `on_auth_user_created` trigger).
- Spec 15: `listings.seller_id` is `not null`.

## Approved decisions

1. Add **one** column, `profiles.status`, not two booleans. Two booleans
   (`enabled`, `deleted`) allow a meaningless state, enabled and deleted at the
   same time. One column with three values cannot.
2. Values: `active` (the default, set at sign-up), `suspended` (disabled by us,
   for example while we wait for documents), `deleted` (the user deleted their
   account). It is `text` with a `check` constraint, like `listings.status`.
3. Add `profiles.deleted_at timestamptz`, empty unless the status is `deleted`.
4. **Only listings from `active` sellers are shown** on the site. Suspending a
   seller hides their listings but deletes nothing.
5. Nothing is deleted. Rows and Storage files stay in all three states, so no
   Storage cleanup is needed in this spec.
6. A user can never change their own status. Only an admin (the dashboard, SQL,
   or a future server-side flow) sets it.
7. `listings.seller_id` keeps its required rule, and the foreign key becomes
   `on delete restrict`, so hard-deleting a profile or an Auth user that still
   owns listings is refused instead of removing history.
8. Listing policy names that became misleading in spec 13 are renamed here,
   because these same policies are rewritten.

## Scope

In scope:

- The new columns and constraints on `profiles`.
- A rule that stops users from updating `status` and `deleted_at`.
- The read policies on `listings` (and `listing_images`, if needed) so only
  `active` sellers' listings are public.
- The foreign key change to `restrict`.
- The featured listings query and its test.
- Live verification, the docs, and the backlog.

Out of scope:

- Anything that sets the status from the app: a "delete my account" screen or
  Server Action, an admin screen, or suspending from code. For now an admin
  changes the status by hand.
- Blocking sign-in for suspended or deleted accounts. Changing `status` does not
  touch `auth.users`; banning the login is a separate step done by hand until an
  admin flow exists.
- Anonymising a deleted profile's name or email, and any legal erasure of data
  (GDPR). Decide this with the team after the MVP. See the backlog.
- Deleting Storage files, and a retention policy for sold listings.
- Showing the seller, or their status, on any screen.

## Migration

Add one migration in `supabase/migrations/`, named with a timestamp after the
latest (`20261228131842_assign_listing_sellers.sql`), and apply it with the same
approach as specs 13 to 15: the committed file and the applied migration must
match. Do not edit the earlier migrations. Inspect the live schema first.

The migration does these steps, in order:

1. **Columns.**
   - `profiles.status text not null default 'active'`, with a check that it is
     one of `active`, `suspended`, `deleted`. Existing rows become `active`.
   - `profiles.deleted_at timestamptz null`, with a check that it is set exactly
     when `status = 'deleted'`.
2. **Users cannot change status.** The "Users can update their profile" policy
   allows updating any column of the user's own row, so a suspended user could
   set themselves back to `active`. Revoke `update` on `public.profiles` from
   `authenticated` and grant `update (display_name)` only. `anon` has no update
   right. Check the live grants first, and also confirm the `updated_at` trigger
   still works afterwards.
3. **Read policies.** Rewrite the `select` policies on `public.listings`:
   - For `anon`: a listing is readable when its `status` is `active` **and** its
     seller's profile has `status = 'active'`.
   - For `authenticated`: the same, or the user is the listing's seller (so a
     seller can still see their own drafts and sold items).
   - Rename them to say what they do, for example "Active listings of active
     sellers are readable". Use `drop policy` and `create policy`, keep the
     role lists and the `(select auth.uid())` pattern from the existing policies.
   - `listing_images` policies read `listings` through an `exists` subquery, so
     they should follow automatically. Verify it (see below). Change them only if
     images of a hidden listing are still readable, and rename them too if so.
4. **Foreign key.** Replace `listings_seller_id_fkey` with the same constraint
   (same name, same columns) using `on delete restrict`. `listings_seller_id_idx`
   already exists, so no new index is needed there. Check the lookup of a
   seller's status in the policy is served by the primary key on `profiles`.

Notes:

- Keep every object name schema-qualified. Do not use `security definer`.
- `profiles` stays publicly readable (policy "Profiles are publicly readable").
  The `status` column therefore becomes publicly readable too. That is accepted:
  it is needed for the policy, and it is not sensitive. If it later should be
  private, move it to a separate table.
- Run the security and performance advisors afterwards and fix every warning this
  work introduces.

## Application change

Change `getFeaturedListings` in `lib/listings/get-featured-listings.ts` so the
query also requires the seller's profile to be `active`, in addition to the
database policy. The policy is the guard; the query filter keeps the home page
correct for every viewer, including a signed-in seller viewing the page, who is
allowed by the policy to read their own non-public listings.

- Join `profiles` through the existing foreign key as an inner join and filter on
  `status = 'active'`, in the same query. Do not make a second request.
- Keep the other filters, ordering, limit, and the empty-list fallback on error.
- Do not add the status to the `Listing` type or to any component.

## TypeScript types

Regenerate `types/database.ts` after the migration. `profiles` gains `status` and
`deleted_at`. Do not edit it by hand beyond matching Prettier formatting (the
generated file is not formatted), and do not add `any`, `unknown as`, or
non-null assertions.

## Tests

Update `lib/listings/get-featured-listings.test.ts`:

- The query asks for the seller's status to be `active`.
- A result with no cover image or an unknown condition is still skipped, and an
  error still gives an empty list (existing behaviour must not regress).

Test behaviour, not the SQL. The database rules are verified against the real
project below.

## Verification

Run all project checks:

```text
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
```

Also verify in the live Supabase project. Do **not** leave any demo account
suspended or deleted. Do each state check inside a transaction that is rolled
back.

1. Before the migration, record: 30 listings, 6 per demo seller, 5 demo sellers
   plus the other accounts, all with a profile.
2. After the migration, every profile has `status = 'active'` and no
   `deleted_at`. The checks on `status` and `deleted_at` reject an unknown value,
   and reject `deleted` without a date and a date without `deleted`.
3. As `anon`, 30 listings are readable. In a rolled-back transaction, set one
   demo seller to `suspended`: `anon` then reads 24 listings, none from that
   seller, and none of their `listing_images`. Repeat for `deleted`.
4. As `authenticated` and signed in as that suspended seller (set the JWT claims
   in the transaction), the seller can still read their own listings, and other
   users cannot read them.
5. As `authenticated`, updating your own `display_name` works, and updating your
   own `status` or `deleted_at` fails with a permission error.
6. Deleting a profile that owns listings, inside a rolled-back transaction, fails
   because of `restrict`. Deleting a profile with no listings still works there.
7. `pg_constraint` shows `listings_seller_id_fkey` with `on delete restrict`, and
   the other foreign keys are unchanged.
8. The new accounts get `status = 'active'` from the sign-up trigger without any
   change to the trigger (insert a throw-away `auth.users` row in a rolled-back
   transaction).
9. The production build's home page still shows the 10 featured listings with
   images.
10. The security and performance advisors report no new issue.

## Success criteria

The spec is accepted only when:

1. Every profile has a status, defaulting to `active` for new accounts.
2. Listings from suspended or deleted sellers are hidden from the public and
   from the home page, and nothing is deleted.
3. A user cannot change their own status.
4. A profile that still owns listings cannot be hard-deleted.
5. The home page behaves exactly as before for active sellers.
6. The migration is committed, matches what is applied, and re-applies safely.
7. `types/database.ts` is regenerated and committed.
8. Typecheck, lint, formatting, tests, build, and the advisor checks pass.
9. `docs/project-progress.md` records the implementation. The "Spec 15" item in
   "Known gaps / next steps" is replaced by what is left. The backlog item about
   renaming the listing read policies is removed, and the Storage item is
   updated.
10. Only after user acceptance, the folder moves to
    `specs/completed/16-profile-status`.

## Follow-up specs

- "Delete my account": a server-side flow that sets `status = 'deleted'` and
  `deleted_at`, blocks the login, and decides what to anonymise.
- Suspending an account from an admin screen, including blocking its sign-in.
- Legal erasure (GDPR): what must be removed and what is kept (for example sold
  listings for finance records), including Storage files and the email. Needs a
  decision with the team.
- Showing the seller on the listing card and a seller profile page.
- The `ListingCard` type from `docs/backlog.md`.
