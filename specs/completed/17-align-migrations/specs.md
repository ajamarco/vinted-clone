# Spec 17: Align the migration files with the live database

## Goal

Make it possible to rebuild the database from `supabase/migrations/` alone, so
that the repository, not one Supabase project, describes the database structure
and its seed data.

Today a rebuild fails. The live project has seven applied migrations, but the
repository has only six files. `create_categories_table` (version
`20261205115051`, spec 12) is missing, and the spec 13 migration needs its table
because `listings.category_id` references it.

## Depends on

Specs 12 to 16. They created everything this spec has to reproduce.

## What the live database showed (checked read-only, 2026-12-28)

- `supabase_migrations.schema_migrations` stores the SQL of all seven applied
  migrations in its `statements` column, including the missing one.
- Its seed inserts `Designer` at position 3. The live row is `Books` (slug
  `books`), changed by hand in the dashboard. No migration records that change.
- The Storage policy `Spec 13 temporary seed uploader` exists live, with
  `with check (false)`. No recorded migration creates it.
- The live tables give `anon`, `authenticated` and `service_role` only limited
  default privileges. A new database may have different defaults, so grants can
  differ after a rebuild even when every file runs.

## Approved decisions

1. Seed data matches what is live today, including `Books`. The category names
   are placeholders, and the table stays: the header reads it and every listing
   needs a category.
2. The temporary spec 13 Storage policy is left out of the migrations. The
   product does not need it: it was only used to upload the seed image and now
   denies everything.
3. Migrations cover database structure and seed data only.

## Approaches

For the missing file and the renamed category:

- **Restore the recorded SQL, then add a small migration for the rename
  (chosen).** Every file matches what was applied, and the history stays honest.
  It costs one extra file.
- Restore the file but type `Books` into its seed. One file fewer, but it no
  longer matches what was applied under that version.
- Replace all the files with one dump of the live schema. Shortest to read, but
  it loses the history and does not match the recorded versions.

For proving that a rebuild works:

- **A local Supabase stack in Docker (chosen).** Free, disposable, and cannot
  touch the shared project.
- A Supabase branch or a second project. Closer to hosted settings, but it may
  cost money and needs the team's account.

## Scope

In scope:

- Restoring the missing migration file.
- One new migration for the `Books` rename.
- Comparing the other files and the live schema.
- Replaying all files on an empty local database.
- Docs.

Out of scope:

- Auth dashboard settings, keys and environment variables.
- Uploading the seed image (`seed/image001.webp`). A rebuilt database has no
  image file until it is uploaded.
- Creating the five demo accounts as part of the migrations.
- Deleting the temporary policy or Auth user from the live project (already in
  `docs/backlog.md`).
- Application code, `types/database.ts`, and any change in behaviour or
  appearance.
- Renaming the two listing image policies whose names Postgres cut off at 63
  characters. They replay the same way, so they are not a difference.

## Work

### 1. Restore the missing file

Create `supabase/migrations/20261205115051_create_categories_table.sql` from the
recorded `statements` for that version, without changing the SQL. Do not apply
it: the live database already has it.

### 2. Record the rename

Add a migration, named with a timestamp after the latest file, that changes the
category at position 3 from `Designer` / `designer` to `Books` / `books`. Match
on `slug = 'designer'`, so it changes nothing where the row is already `Books`.
Apply it to the live project with `apply_migration` (it updates no row there),
and give the file the version the server assigns.

### 3. Compare

- Compare each of the six existing files with the recorded `statements` for its
  version. Differences in comments and whitespace are fine. Report anything else
  to the user before changing it. Do not edit applied migration files without
  approval.
- After the replay in step 4, compare the local database with the live one:
  tables, columns, defaults, constraints, indexes, row level security (enabled
  and forced), policies, table, column, sequence and function grants, functions,
  triggers (including the one on `auth.users`), the `listing-images` bucket
  settings, and the policies on `storage.objects`.
- Compare the seed rows: categories, listings (with their category and seller)
  and listing images. Ignore generated timestamps and user ids.

If something differs, other than the temporary policy, fix it with a **new**
migration that states the intended result explicitly (for grants: `revoke`, then
`grant`). It must be safe to apply to the live project. Ask the user first if
the fix would change what the live database does.

### 4. Replay on an empty database

Use the Supabase CLI through `npx`, not as a project dependency. This needs
Docker running. `supabase init` adds `supabase/config.toml`; commit it, after
checking that it holds no secret. Do not link or push to the live project.

`assign_listing_sellers` stops on purpose when the five demo accounts do not
exist. On the local database, apply the files up to that point, create
`example-acc01@gmail.com` to `example-acc05@gmail.com` (the sign-up trigger
gives them profiles), then apply the rest.

### 5. Document the rebuild

Add a short section to `docs/nextjs-stack-rules.md`:

- Every database change is a file in `supabase/migrations/`, matching what is
  applied. Changes made by hand in the dashboard are not reproducible.
- How to rebuild, including the manual steps: create the demo accounts, upload
  the seed image, set the Auth settings and environment variables.

## Verification

1. The migration versions in the repository equal those in the live history,
   one file each.
2. On an empty local database, all files apply in order with no error, apart
   from the expected stop before the demo accounts exist.
3. The comparison in step 3 shows no difference other than the temporary policy.
4. The local database has 9 categories with `Books` at position 3, 30 listings
   (6 per demo seller, 10 featured) and 30 cover images.
5. The live project still has the same category, listing, image and account
   counts as before, and only the one new migration in its history.
6. `npm run typecheck`, `lint`, `format:check`, `test` and `build` pass (the old
   `.mcp.json` format warning aside).

## Success criteria

1. An empty database can be rebuilt from `supabase/migrations/` and the
   documented manual steps.
2. The rebuilt structure and seed data match the live database.
3. Nothing changes for users of the app.
4. `docs/project-progress.md` records the work, and the migration gap is removed
   from "Known gaps / next steps".
5. Only after user acceptance, the folder moves to
   `specs/completed/17-align-migrations`.
