# Spec 14: Profile on sign-up

## Goal

Every account gets a `public.profiles` row. Today sign-up only creates a login
in `auth.users`, so a user has no public identity and could not create a listing
(`listings.seller_id` points to `profiles`). Add a database trigger that creates
the profile automatically, and fill in the profiles that are missing for the
accounts that already exist.

This is a small, database-only spec. It does not change any screen.

## Depends on

- Spec 10: Supabase Auth sign-up.
- Spec 13: the `public.profiles` table, its constraints, and its RLS policies.

## Approved decisions

1. Create the profile with a **database trigger** on `auth.users`, not in
   application code.
2. The default `display_name` is `Member ` followed by the first six characters
   of the user's id without dashes, for example `Member 8f2a1c`. It is not based
   on the email, because `profiles` is publicly readable.
3. Fill in profiles for the existing accounts with SQL **in the same migration**,
   not with a separate script. It only touches accounts that have no profile, so
   it does nothing on a fresh project.
4. Changing the display name is possible later without a schema change: the
   existing "Users can update their profile" policy already allows it. A profile
   editor is a later spec.
5. Listing ownership (`seller_id` required, demo sellers, delete rules) is spec
   15, not this one.

## Scope

In scope:

- A trigger function that inserts the profile.
- A trigger on `auth.users` that calls it after each insert.
- A backfill for existing accounts without a profile.
- Live verification and a security advisor check.
- Updating the docs.

Out of scope:

- A profile editor, avatar, or a name field on the sign-up form.
- Any change to listings, `seller_id`, demo sellers, or delete rules (spec 15).
- What a ban does to listings, and deleting Storage files when an account is
  deleted.
- Email confirmation, password recovery, or route protection.
- Changes to `lib/auth/actions.ts` or any component. Sign-up keeps working as it
  does now.

## Trigger function

Create `public.handle_new_user()`:

- `returns trigger`, `language plpgsql`.
- `security definer`, because the Auth system that inserts into `auth.users`
  does not have permission to write to `public.profiles`. This is the one place
  in the project where `security definer` is allowed, for this reason.
- `set search_path = ''`, and every object name inside it is schema-qualified
  (`public.profiles`).
- Inserts one row into `public.profiles` with `id = new.id` and the default
  display name from decision 2.
- Uses `on conflict (id) do nothing`, so a profile that already exists never
  makes sign-up fail.
- Returns `new`.

Revoke execute on the function from `public`, `anon`, and `authenticated`. It is
trigger infrastructure, not an API, and the Data API must not be able to call
it.

The generated name is always 13 characters (`Member ` plus six), so it can never
break the 2 to 50 character and no-surrounding-spaces checks. The trigger must
never be able to make a sign-up fail.

## Trigger

Create `on_auth_user_created` as an `after insert` trigger on `auth.users`,
`for each row`, executing `public.handle_new_user()`.

## Backfill

In the same migration, insert a profile for every `auth.users` row that has no
`public.profiles` row, using the same display name rule. Use `not exists` or
`on conflict (id) do nothing` so it is safe to run again. Running it on a project
with no accounts inserts nothing.

## Migrations

1. Inspect the live schema and migration history first.
2. Add one new migration file in `supabase/migrations/`, named with a timestamp
   after the existing two, and apply it with the same approach as spec 13 (the
   committed file and the applied migration must match).
3. Do not edit the applied migrations from spec 12 or spec 13.
4. Do not use the `service_role` key in committed code.
5. Run the security advisors after the migration and fix every warning this work
   introduces. A `security definer` function in `public` that `anon` can execute
   would be one; the revokes above must prevent it.

## TypeScript types

Regenerate `types/database.ts` after the migration. Commit it only if it
changed. Do not edit it by hand, and do not add `any`, `unknown as`, or
non-null assertions.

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

1. Before the migration, record the number of rows in `auth.users` and
   `public.profiles` (5 and 0 when this spec was written).
2. After the migration, `public.profiles` has exactly one row for every row in
   `auth.users`, each named `Member ` plus six characters, and no account is
   left without a profile.
3. The trigger exists on `auth.users` and fires `after insert`.
4. In a transaction that is rolled back, insert a throw-away row into
   `auth.users` and confirm its profile appears with the expected name. Nothing
   remains afterwards.
5. A real sign-up through the running app creates the account and its profile,
   and the visitor is signed in as before. Delete the test account only with the
   user's approval.
6. `anon` and `authenticated` cannot execute `public.handle_new_user()`, shown by
   a privilege check and by a failed call through the Data API.
7. Re-running the backfill statement inserts no rows.
8. The security advisor reports no new issue.

## Success criteria

The spec is accepted only when:

1. Every new sign-up gets a profile automatically with a default `Member …`
   display name.
2. Every existing account has a profile.
3. The trigger function cannot be called through the Data API.
4. Sign-up, sign-in, and sign-out behave exactly as before.
5. The migration is committed, matches what is applied, and re-applies safely in
   a fresh project.
6. Typecheck, lint, formatting, tests, build, and the advisor check pass.
7. `docs/project-progress.md` records the implementation, and the Supabase notes
   in `docs/nextjs-stack-rules.md` mention that profiles are created by the
   trigger.
8. Only after user acceptance, the folder moves to
   `specs/completed/14-profile-on-sign-up`.

## Follow-up specs

- Spec 15: listing ownership. Demo sellers, required `seller_id`, cascade
  deletes, and the policy renames from the backlog.
- Profile editor so a user can change their display name.
- Ban handling and Storage cleanup on account deletion.
- Create/edit listing form.
