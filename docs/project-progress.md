# Project Progress Tracker

A running log of completed work on this project. Agents read this at the start of a task to learn what already exists, and append to it when a task is finished.

## How to use this file

- **Start of a task:** read this whole file before writing code.
- **One entry per spec:** add it once the spec is implemented, not when it is written or revised. Later changes to that spec's work, including the user's acceptance, update the same entry.
- **Tasks without a spec:** add one entry when the task is complete.
- New entries go at the **top** of the "Completed work" list (newest first). Add them before reporting the task as done.
- Keep entries short and factual. Record what exists now, not the process.
- If a later spec or task changes or replaces earlier work, note what it supersedes in its own entry. Do not rewrite the earlier one.
- Move anything left unfinished or deferred into "Known gaps / next steps".

### Entry template

```md
### YYYY-MM-DD — Feature or task name

- **Spec:** `specs/NN-name` (or "none" if the task had no spec)
- **Summary:** one or two sentences on what was done.
- **Key files:** `path/to/file.tsx`, `path/to/other.ts`
- **Decisions / notes:** anything a future agent should know (trade-offs, conventions introduced, gotchas).
- **Follow-ups:** open items, or "none".
```

## Completed work

### 2027-01-01 — Item page buttons, postage and returns

- **Spec:** `specs/completed/31-item-page-actions` (accepted by the user)
- **Summary:** The item page has "Buy now", "Make an offer", a save button, a postage line under the price and a box about postage, protection and returns. Phones get the design's bottom bar and a heart over the photos.
- **Key files:** `components/listings/item/ItemActions.tsx`, `ItemBuyBar.tsx`, `ItemPerks.tsx`, `SaveButton.tsx`, `ItemSummary.tsx`, `ItemGallery.tsx`, `app/items/[item]/page.tsx`
- **Decisions / notes:**
  - The buttons do nothing yet, and the texts are examples for the team to agree (`docs/backlog.md`).
  - The desktop and phone buttons are both in the page and CSS shows one pair, so jsdom sees both.
  - Typecheck, lint, 243 tests and build pass; `format:check` only warns about `.mcp.json`. Checked in Edge against the production build at 1280px and 390px: the phone bar stops above the footer, no sideways scroll, no console errors.
- **Follow-ups:** This completes the item page design, apart from data that is not stored (original price, postage price, reviews, colour and measurements).

### 2027-01-01 — Item page on phones

- **Spec:** `specs/completed/30-item-page-mobile` (accepted by the user)
- **Summary:** Below 768px the item page matches the mobile design: a back link, swipeable photos with dots, the badge beside the brand and tighter sizes. Desktop is unchanged. This supersedes spec 28's trail on narrow screens.
- **Key files:** `components/listings/item/ItemPhotoSlides.tsx`, `ItemBackLink.tsx`, `ItemGallery.tsx`, `ItemSummary.tsx`, `SellerPanel.tsx`, `app/items/[item]/page.tsx`
- **Decisions / notes:**
  - Both layouts are in the page and CSS shows one, so jsdom sees both. `ItemGallery.test.tsx` mocks the phone row for that reason.
  - With several photos, the first slide and the large photo share `MAIN_PHOTO_SIZES`, so the browser downloads it once. With one photo or none there is no row.
  - The back link reads "Subcategory" and goes to `#`, like the breadcrumb placeholder.
  - The "More from" heading is also 22px on phones, as in the design, though the spec names only the other two.
  - Typecheck, lint, 238 tests and build pass; `format:check` only warns about `.mcp.json`. Checked in Edge against the production build at 390px and 1280px: dots follow the arrow key and scrolling, no image requested twice, no sideways scroll, no console errors. Touch swiping was not tried on a real phone.
- **Follow-ups:** The save button and buy bar come with the item page buttons (`docs/backlog.md`).

### 2027-01-01 — More from the seller

- **Spec:** `specs/completed/29-item-seller-listings` (accepted by the user)
- **Summary:** The item page ends with "More from {seller}": up to four of the seller's newest other listings, with a "View all" link. The section is left out when there are none.
- **Key files:** `components/listings/item/SellerListings.tsx`, `lib/listings/get-seller-listings.ts`, `to-listing.ts`, `get-featured-listings.ts`, `get-listing.ts`, `app/items/[item]/page.tsx`
- **Decisions / notes:**
  - The user may later change this section to show similar items instead.
  - Newest first, then highest id. The sample listings share one date, so the id decides their order.
  - Card queries share `LISTING_CARD_COLUMNS` and `toListings`. The cards are the home page's, unchanged.
  - "View all" is `#` until there is a seller profile page.
  - Typecheck, lint, 234 tests and build pass; `format:check` only warns about `.mcp.json`. Checked in Edge against the production build at 1280px and 390px: four cards, the first opens its item, no sideways scroll, no console errors.
- **Follow-ups:** none.

### 2027-01-01 — Item page breadcrumbs

- **Spec:** `specs/completed/28-item-breadcrumbs` (accepted by the user)
- **Summary:** The item page shows "Home / Category / Subcategory / title" above the photo and summary.
- **Key files:** `components/listings/item/ItemBreadcrumbs.tsx`, `app/items/[item]/page.tsx`
- **Decisions / notes:**
  - "Category" and "Subcategory" are fixed placeholder words with `#` links, because the category structure is not decided. The stored category is not used in the trail.
  - Typecheck, lint, 229 tests and build pass; `format:check` only warns about `.mcp.json`. Checked in Edge against the production build at 1280px and 390px: no sideways scroll, no console errors.
- **Follow-ups:** Use real categories in the trail once their structure is decided.

### 2027-01-01 — Material, parcel size, and mandatory brand and size

- **Spec:** `specs/completed/27-listing-fields` (accepted by the user)
- **Summary:** `listings.brand` and `size` are now `not null`, and listings have an optional `material` and a mandatory `parcel_size_id` from the new `parcel_sizes` table. "Item details" shows Category, Brand, Size, Condition and Material.
- **Key files:** `supabase/migrations/20270101212624_add_listing_material_and_parcel_size.sql`, `types/database.ts` (edited by a script, not generated), `lib/listings/get-listing.ts`, `components/listings/item/ItemSpecs.tsx`
- **Decisions / notes:**
  - Parcel size and its hint are shown nowhere yet; they are for the add-listing page. The hints are drafts for the team.
  - A listing form must always send brand, size and parcel size. Words such as "Unbranded" and "One Size" are ordinary values.
  - Checked live as a signed-in seller (rolled back): each refused and accepted value in the spec behaved as written, and `parcel_sizes` cannot be written. The security advisor shows only the old leaked-password warning. The database rebuild test passed.
  - Typecheck, lint, 226 tests and build pass; `format:check` only warns about `.mcp.json`. Checked in Edge against the production build at 1280px and 390px: no sideways scroll, no console errors.
- **Follow-ups:** A brand list is in `docs/backlog.md`.

### 2027-01-01 — Item description and details

- **Spec:** `specs/completed/26-item-description-and-details` (accepted by the user)
- **Summary:** Below the photo and summary, the item page shows the seller's description and a table with brand, size and condition.
- **Key files:** `components/listings/item/ItemDescription.tsx`, `ItemSpecs.tsx`, `lib/listings/get-listing.ts`, `app/items/[item]/page.tsx`
- **Decisions / notes:**
  - Only stored fields are shown; the design's colour, material and measurements are left out. The user wants to discuss the fields every listing has in the next spec.
  - The buttons, postage and returns are in `docs/backlog.md`, to be built last.
  - The sample descriptions are only examples; the user does not want them rewritten.
  - Typecheck, lint, 228 tests and build pass; `format:check` only warns about `.mcp.json`. Checked in Edge against the production build at 1280px and 390px: no sideways scroll, no console errors.
- **Follow-ups:** Next: discuss the fields every listing has.

### 2027-01-01 — Seller panel on the item page

- **Spec:** `specs/completed/25-item-seller-panel` (accepted by the user)
- **Summary:** The item page shows the seller's name, "No reviews yet" and a "View profile" link below the chips.
- **Key files:** `components/listings/item/SellerPanel.tsx`, `components/ui/icons/UserIcon.tsx`, `lib/listings/get-listing.ts`, `app/items/[item]/page.tsx`
- **Decisions / notes:**
  - The user chose "No reviews yet" over made-up ratings, and a `#` link until there is a profile page.
  - The right column is now a wrapper in the page, holding `ItemSummary` and `SellerPanel`. Later sections of that column (actions above the panel, perks below it) go in the same wrapper.
  - Typecheck, lint, 224 tests and build pass; `format:check` only warns about `.mcp.json`. Checked in Edge against the production build at 1280px and 390px: no sideways scroll, no console errors.
- **Follow-ups:** Reviews and a seller profile page are later work.

### 2027-01-01 — Size, condition and tag chips on the item page

- **Spec:** `specs/completed/24-item-chips` (accepted by the user)
- **Summary:** The item page shows chips under the price: the size, the condition and one per tag.
- **Key files:** `components/listings/item/ItemSummary.tsx`, `lib/listings/get-listing.ts`, `listing-condition.ts`, `app/items/[item]/page.tsx`
- **Decisions / notes:**
  - The user chose the size as stored (no "Size" in front) and "condition" after each condition except "New with tags". The home page cards still show the bare condition.
  - `isCondition` moved from `get-featured-listings.ts` to `listing-condition.ts`, which also holds the item page labels.
  - Typecheck, lint, 223 tests and build pass; `format:check` only warns about `.mcp.json`. Checked in Edge against the production build at 1280px and 390px (Vintage OneStep Camera): seven chips, no sideways scroll, no console errors.
- **Follow-ups:** none.

### 2027-01-01 — Item thumbnails and a limit of 5 photos

- **Spec:** `specs/completed/23-item-thumbnails` (accepted by the user)
- **Summary:** The item page shows up to four thumbnails under the large photo, and choosing one swaps the two. A listing can have at most 5 photos.
- **Key files:** `components/listings/item/ItemGallery.tsx`, `lib/listings/get-listing.ts`, `app/items/[item]/page.tsx`, `supabase/migrations/20270101153650_limit_listing_images_to_five.sql`
- **Decisions / notes:**
  - `listing_images.position` is now 0 to 4, which with the unique position per listing gives the limit. Storage files are not limited.
  - `ItemGallery` is a Client Component, keyed by listing in the page so each listing starts on its main photo.
  - Checked live (rolled back): positions 1 to 4 accepted; 5, -1 and a repeated position refused. The security advisor shows only the old leaked-password warning. The database rebuild test passed.
  - Typecheck, lint, 217 tests and build pass; `format:check` only warns about `.mcp.json`. Checked in Edge at 1280px and 390px with the 5-photo listing (Running Shorts) and a 1-photo listing: swaps work by click and keyboard, no sideways scroll, no console errors.
- **Follow-ups:** Later: arrows and swiping. Reordering photos needs the unique position constraint to be deferrable.

### 2027-01-01 — Item photo, brand, title and price

- **Spec:** `specs/completed/22-item-gallery-and-summary` (accepted by the user)
- **Summary:** The item page shows the main photo with its badge, and the brand, title and price, in the design's two columns. This replaces the placeholder from spec 20.
- **Key files:** `app/items/[item]/page.tsx`, `components/listings/item/ItemGallery.tsx`, `ItemSummary.tsx`, `lib/listings/get-listing.ts`, `listing-badge.ts`, `listing-images.ts`, `types/listing.ts`
- **Decisions / notes:**
  - New item page sections go in `components/listings/item/`; the spec lists the planned split. `ItemDetails.tsx` is gone.
  - The main photo is the image with the lowest `position`. The home page still requires `position` 0.
  - Typecheck, lint, 215 tests and build pass; `format:check` only warns about `.mcp.json`. Checked in Edge against the production build at 1280px and 390px: the photo loads and there is no sideways scroll.
- **Follow-ups:** Next spec: thumbnails and a limit of 5 images per listing (restrict `listing_images.position` to 0–4 in a migration; swapping positions on a full listing also needs the unique constraint to be deferrable).

### 2026-12-31 — Listing tags

- **Spec:** `specs/completed/21-listing-tags` (accepted by the user)
- **Summary:** `listings.tags` holds up to 5 free-text tags of up to 15 characters. The 30 sample listings have tags. Sellers can no longer set or change `is_featured` or `badge`. No page shows or edits tags yet.
- **Key files:** `supabase/migrations/20261231192134_add_listing_tags.sql`, `types/database.ts`, `docs/nextjs-stack-rules.md`
- **Decisions / notes:**
  - The tag rules live in `public.is_valid_listing_tags`, used by `listings_tags_check`. Changing a limit needs a new migration, and existing rows are not rechecked when only the function changes.
  - Verified live as a signed-in seller, rolled back: allowed values were accepted, each bad value in the spec was refused, and writes to `is_featured` and `badge` were denied. The security advisor shows only the old leaked-password warning.
  - The database rebuild test passed, with the same tags and grants as live. Typecheck, lint, 207 tests and build pass; `format:check` only warns about `.mcp.json`. `types/database.ts` was edited by hand.
  - Discussed, not built: a daily cap on new listings per user, to go with the add-listing work. Sellers can still set `created_at` themselves.
- **Follow-ups:** none.

### 2026-12-31 — Item page

- **Spec:** `specs/completed/20-item-page` (accepted by the user)
- **Summary:** Home page cards open a public placeholder page at `/items/{code}-{slug}`. The code is a new random 12-character `listings.public_id`.
- **Key files:** `app/items/[item]/page.tsx`, `components/listings/ItemDetails.tsx`, `lib/listings/item-path.ts`, `get-listing.ts`, `supabase/migrations/20261231134125_add_listing_public_id.sql`, `types/database.ts`
- **Decisions / notes:**
  - The internal id never appears in an address. A missing or old slug gets a 308 to the correct one; an unknown, hidden or invalid code gets a 404; a failed read shows the error page.
  - `authenticated` now writes `listings` per column, so a new column must be granted (see the stack rules).
  - Verified live: 30 listings with 30 distinct codes; a seller cannot insert or update `public_id` but can still insert and update otherwise (rolled back). The security advisor shows only the old leaked-password warning.
  - Against the production build: 10 card links, 200 with the heading and tab title, 308 for code-only and old slug, 404 for `/items/1`, `/items/abc` and an unused code.
  - Typecheck, lint, 207 tests and build pass. `format:check` only warns about `.mcp.json`. `types/database.ts` was edited by hand.
  - The database rebuild test passed on a local stack: all migrations apply, 30 listings with 30 distinct codes, and the `public_id` privileges match the live project.
- **Follow-ups:** none.

### 2026-12-31 — Spec 19 closed

- **Spec:** `specs/completed/19-pounds-and-small-fixes`
- **Summary:** The user accepted the spec, so the folder moved from `specs/` to `specs/completed/`, unchanged. Earlier entries that say it is still in `specs/` are out of date as of this entry.
- **Key files:** `specs/completed/19-pounds-and-small-fixes/specs.md`
- **Decisions / notes:** Nothing changed in the code.
- **Follow-ups:** none.

### 2026-12-31 — Pounds, phone-width checks and proxy matcher implemented

- **Spec:** `specs/19-pounds-and-small-fixes` (still in `specs/`, awaiting the user's acceptance)
- **Summary:** Prices show in pounds. The sign-in Password error balloon no longer covers "Forgot password?" on phones. The `proxy.ts` matcher dots are escaped.
- **Key files:** `lib/listings/format-gbp-price.ts` (+ test, renamed from `format-eur-price`), `components/listings/GridCard.tsx`, `components/auth/FieldErrorPopover.tsx`, `PasswordInput.tsx`, `SignInForm.tsx`, `proxy.ts`, `proxy.test.ts`
- **Decisions / notes:**
  - `hasLabelLink` on `PasswordInput` moves the balloon to the left below 768px, where it covers the "Password" label instead of the link.
  - Phone-width results (360, 390, 430px in Edge with a phone viewport): `/sign-in` and `/sign-up` have no sideways scroll or clipped balloon text; the balloon over the link was the only failure; the signed-in header is one row with a 44px "Sign out". At 640px (200% zoom) the same balloon failed and is fixed. Design differences already chosen earlier (site header and footer, logo icon, no 6-digit code text) were left.
  - The installed Next.js 16.2.4 names the test helper `unstable_doesMiddlewareMatch`, not `unstable_doesProxyMatch` as its docs and the spec say.
  - A temporary account (`spec19-check-…@example.com`) was created for the header check and deleted.
  - A Playwright viewport with `isMobile` renders true phone widths, so the earlier "headless Edge minimum width" limit no longer applies.
- **Follow-ups:** The user accepts the spec, then it moves to `specs/completed/`.

### 2026-12-31 — Spec 19 written (pounds and two small fixes)

- **Spec:** `specs/19-pounds-and-small-fixes`
- **Summary:** Wrote the spec for showing prices in pounds, checking `/sign-in`, `/sign-up` and the signed-in header at phone widths, and fixing the dots in the `proxy.ts` matcher. Nothing is implemented yet.
- **Key files:** `specs/19-pounds-and-small-fixes/specs.md`
- **Decisions / notes:** Prices keep their numbers (no exchange rate), and `price_cents` / `priceCents` keep their names. The user wants the price formatter safety item done with the listing form, not now. The matcher bug makes the proxy skip more paths than intended (for example `/topng`), not fewer.
- **Follow-ups:** The user reviews the spec, then it is implemented.

### 2026-12-30 — Spec 18 closed

- **Spec:** `specs/completed/18-add-listing-page`
- **Summary:** The user accepted the spec, so the folder moved from `specs/` to `specs/completed/`, unchanged. Earlier entries that say it is still in `specs/` are out of date as of this entry.
- **Key files:** `specs/completed/18-add-listing-page/specs.md`
- **Decisions / notes:** Nothing changed in the code.
- **Follow-ups:** The listing form on `/sell` comes in a later spec.

### 2026-12-30 — Spec process rules made explicit

- **Spec:** none
- **Summary:** At the user's request, `AGENTS.md` and `docs/spec-driven-development.md` now say that specs follow the project's own rules only, not plugin workflows. Removed `specs/18-add-listing-page/plan.md`.
- **Key files:** `AGENTS.md`, `docs/spec-driven-development.md`
- **Decisions / notes:** A spec folder holds `specs.md` only. No subagents or reviewers unless asked. The two form test fixes from spec 18 stay.
- **Follow-ups:** Spec 18 still awaits the user's acceptance.

### 2026-12-30 — Add listing page implemented

- **Spec:** `specs/18-add-listing-page` (still in `specs/`, awaiting the user's acceptance)
- **Summary:** New signed-in-only `/sell` placeholder page, linked from "Sell" and both "List an item" links. Signed-out visitors go to `/sign-in?next=/sell` and return to `/sell` after sign-in or sign-up.
- **Key files:** `app/sell/page.tsx`, `components/listings/AddListing.tsx`, `lib/auth/redirect-paths.ts`, `lib/auth/actions.ts`, `app/sign-in/page.tsx`, `app/sign-up/page.tsx`
- **Decisions / notes:**
  - `next` is followed only if it exactly matches `ALLOWED_REDIRECT_PATHS`. A new page that needs "sign in, then come back" is added to that list.
  - A protected page checks `isSignedIn()` itself; `proxy.ts` still never redirects.
  - Fixed a timing race in two existing tests in `SignInForm` and `SignUpForm` (they checked the error text before it appeared).
- **Follow-ups:** The user tries a real sign-in and sign-up from "Sell" (not done: no account), then accepts the spec. The listing form comes in a later spec.

### 2026-12-29 — Spec 18 written (add listing page)

- **Spec:** `specs/18-add-listing-page`
- **Summary:** Wrote the spec for a signed-in-only `/sell` placeholder page, linked from "Sell" and both "List an item" links, with a return to `/sell` after sign-in or sign-up. Nothing is implemented yet.
- **Key files:** `specs/18-add-listing-page/specs.md`
- **Decisions / notes:** The user chose to return to `/sell` after sign-in and to include the "List an item" links. The listing form fields are not decided yet.
- **Follow-ups:** The user reviews the spec, then it is planned and implemented.

### 2026-12-29 — Spec 17 closed

- **Spec:** `specs/completed/17-align-migrations`
- **Summary:** The user accepted the spec, so the folder moved from `specs/` to `specs/completed/`, unchanged. Earlier entries that say it is still in `specs/` are out of date as of this entry.
- **Key files:** `specs/completed/17-align-migrations/specs.md`
- **Decisions / notes:** Nothing changed in the code or the database. The spec names `supabase/config.toml`; the CLI created `supabase/config.jsonc`.
- **Follow-ups:** none.

### 2026-12-29 — Database rebuild instructions in their own file

- **Spec:** none (follow-up to `specs/17-align-migrations`)
- **Summary:** The rebuild test instructions moved from `docs/nextjs-stack-rules.md` to `docs/database-rebuild-test.md`, and `README.md` links to them. This supersedes the location given in the entry below.
- **Key files:** `docs/database-rebuild-test.md`, `README.md`, `docs/nextjs-stack-rules.md`
- **Decisions / notes:** One copy only; the stack rules point to it.
- **Follow-ups:** none.

### 2026-12-28 — Migration files aligned with the live database

- **Spec:** `specs/17-align-migrations` (still in `specs/`, awaiting the user's acceptance)
- **Summary:** An empty local Supabase database can now be rebuilt from `supabase/migrations/`, and it matches the live one. Restored the missing `categories` file and added two small migrations (the `Books` rename and sequence privileges), both applied live where they change nothing.
- **Key files:** `supabase/migrations/20261205115051_create_categories_table.sql`, `20261228192723_rename_designer_category_to_books.sql`, `20261228193735_limit_sequence_privileges.sql`, `supabase/config.jsonc`, `supabase/local/create-demo-accounts.sql`, `docs/nextjs-stack-rules.md`
- **Decisions / notes:**
  - All seven earlier files match the SQL recorded live (ignoring comments and whitespace).
  - Compared tables, columns, constraints, indexes, policies, table, column and function grants, functions, triggers, the bucket and the seed rows: identical. Policies exclude the temporary spec 13 one. Sequence grants: live `categories_id_seq` showed no explicit list before the new migration, which is the owner-only default.
  - The CLI (3.8.0) creates `config.jsonc`, not the `config.toml` the spec names.
  - With `auto_expose_new_tables` on, the rebuild gives extra table and function grants. It must be off.
  - `supabase start` would apply migrations and fail at the demo accounts, so `db.migrations.enabled` is false. That also makes `db reset` and `db push` skip migrations.
  - How to run the test: "Database migrations" in `docs/nextjs-stack-rules.md`.
- **Follow-ups:** The user accepts the spec, then it moves to `specs/completed/`. Rebuilding a hosted project is untried.

### 2026-12-28 — Spec 17 written (align migration files)

- **Spec:** `specs/17-align-migrations`
- **Summary:** Wrote the spec for making the database rebuildable from `supabase/migrations/` alone. Nothing is implemented yet; only the live database was read.
- **Key files:** `specs/17-align-migrations/specs.md`
- **Decisions / notes:** The missing `categories` SQL is stored in `supabase_migrations.schema_migrations.statements`, so it is restored from there. The dashboard rename to "Books" gets its own small migration. The temporary spec 13 Storage policy is left out (no recorded migration creates it). The rebuild is proven on a local Supabase stack in Docker.
- **Follow-ups:** The user reviews the spec, then it is implemented.

### 2026-12-28 — Spec 16 closed

- **Spec:** `specs/completed/16-profile-status`
- **Summary:** The user accepted the spec, so the folder moved from `specs/` to `specs/completed/`, unchanged. The entry below that says the spec is "still in `specs/`" is out of date as of this entry.
- **Key files:** `specs/completed/16-profile-status/specs.md`
- **Decisions / notes:** The spec text does not mention column grants. The column-grant gap found during implementation is recorded in the "Profile status implemented" entry and in `docs/nextjs-stack-rules.md`, not in the spec, because finished specs are not edited. Nothing changed in the code or the database.
- **Follow-ups:** Spec 17: align the migration files with the live database (see "Known gaps / next steps"). Later: "delete my account" and an admin suspend flow that also block sign-in, and legal erasure (`docs/backlog.md`).

### 2026-12-28 — Profile grants rule added to the stack rules; migration gap noted

- **Spec:** none (follow-up to `specs/16-profile-status`)
- **Summary:** Added the rule about per-column grants on `profiles` to the Supabase section of `docs/nextjs-stack-rules.md`: new `profiles` columns are private until granted in the migration that adds them. Also recorded in "Known gaps / next steps" that the spec 12 `categories` migration file is missing from `supabase/migrations/`, as the seed for the next spec (aligning migration files with the live database). No code or database change.
- **Key files:** `docs/nextjs-stack-rules.md`, `docs/project-progress.md`
- **Decisions / notes:** The user treats this Supabase project as a dev environment shared with the team, not production. Migrations are meant to cover database structure and seed data only; Auth settings, keys, the seed image upload and the demo accounts are known to be outside them.
- **Follow-ups:** The next spec described under "Known gaps / next steps". Spec 16 still awaits the user's acceptance.

### 2026-12-28 — Profile status implemented

- **Spec:** `specs/16-profile-status` (still in `specs/`, awaiting the user's acceptance)
- **Summary:** `profiles` now has `status` (`active`, `suspended`, `deleted`; default `active`) and `deleted_at`. Only listings (and their images) from `active` sellers are public, in the database policies and in the home page query. Nothing is deleted when an account is suspended or deleted. Nothing in the app sets the status yet.
- **Key files:** `supabase/migrations/20261228184528_add_profile_status.sql`, `supabase/migrations/20261228184628_limit_profile_columns_readable.sql`, `lib/listings/get-featured-listings.ts` (+ test), `types/database.ts`
- **Decisions / notes:**
  - Checks on `status`, and on `deleted_at` being set exactly when the status is `deleted`. Users can only update `display_name` on their own profile (column grant), so nobody can change their own status.
  - The four read policies (listings and listing images, for visitors and for signed-in users) were renamed and, for listings, now require an active seller; signed-in sellers still see their own listings. The images policies only got new names: they read `listings` through a subquery, which already follows the listing policies. This removes the backlog item about renaming the merged policies.
  - `listings_seller_id_fkey` is now `on delete restrict`. Deleting a profile that owns listings is refused. A profile with no listings can still be deleted.
  - **Gotcha, not in the spec:** grants on `profiles` are per column, and `anon` and `authenticated` also had a table-wide select, so `deleted_at` was readable by everyone after the first migration. A second migration replaced the table-wide select with a column list (`id`, `display_name`, `created_at`, `updated_at`, `status`). The new `status` column also needed an explicit select grant, because the read policies look it up as the visitor. The app does not read `profiles` directly. Any future column on `profiles` must be granted explicitly if it should be readable.
  - The home page query joins `profiles` with an inner join (`profiles!inner(status)`) and filters on `profiles.status = 'active'`. It is needed even with the policy, because a signed-in seller may read their own non-public listings.
  - Verified live, each state in a block that rolls back (no account was left changed): visitors read 30 listings and 30 images; with one demo seller suspended they read 24 and 24, and the same when that seller is deleted; the owner still reads their own 6; another user sees none of them. A user can update their own display name, not `status` or `deleted_at`. Unknown status, `deleted` without a date, and a date without `deleted` are all rejected. Deleting a profile with listings fails; a throw-away account got `active` from the existing trigger. After the second migration `deleted_at` is not readable by `anon` or `authenticated`. Final state: 11 users and profiles, all `active`, 30 listings. The advisor shows only the old leaked-password warning and two unused-index notes (`listings_category_id_idx`, `listing_images_listing_id_idx`).
  - Typecheck, lint, 151 tests and build pass; `format:check` only warns about `.mcp.json`. The production home page returns 200 with 10 listing images plus 4 hero images, so the new join works against the real project. `types/database.ts` was edited by hand to the generated types for `profiles` only (the generated file is not Prettier-formatted).
  - The first status check script used `set local role` inside a block that raised an error to report results, which rolls everything back.
- **Follow-ups:** The user accepts the spec, then it moves to `specs/completed/`. Later specs: "delete my account" and an admin suspend flow (both must also block sign-in, which the status alone does not), and the legal erasure decision in `docs/backlog.md`.

### 2026-12-28 — Spec 16 rewritten as profile status

- **Spec:** `specs/16-profile-status` (replaces `specs/16-delete-seller-cascade`, whose folder was removed because nothing was implemented)
- **Summary:** After discussing deletion with the user, spec 16 no longer uses `on delete cascade`. It adds `profiles.status` (`active`, `suspended`, `deleted`, default `active`) and `deleted_at`, shows listings only from `active` sellers (database policy plus the featured listings query), keeps all data, and changes the seller foreign key to `on delete restrict`. Nothing is implemented yet.
- **Key files:** `specs/16-profile-status/specs.md`, `docs/backlog.md`
- **Decisions / notes:** One status column instead of two booleans (`enabled`/`deleted`), because two booleans allow a meaningless state. A user must not be able to set their own status: the existing update policy allows any column, so the spec revokes table-wide update and grants only `display_name`. Nothing sets the status from the app yet, and it does not block sign-in; both are later specs. Legal erasure and Storage cleanup are in the backlog as a team decision. The spec also renames the two listing read policies (backlog item removed when implemented). The entry below describes the earlier cascade version.
- **Follow-ups:** Implement spec 16.

### 2026-12-28 — Spec 16 written (delete a seller with their listings)

- **Spec:** `specs/16-delete-seller-cascade` (superseded by the entry above)
- **Summary:** Wrote the spec for changing `listings_seller_id_fkey` to `on delete cascade`, so deleting an account removes its profile, listings and image rows. Nothing is implemented yet; this entry only records that the spec exists.
- **Key files:** `specs/16-delete-seller-cascade/specs.md`, `docs/backlog.md`
- **Decisions / notes:** The other links in the chain already cascade (`profiles` to `auth.users`, `listing_images` to `listings`), so one foreign key changes. Decided with the user: bans are left out; Storage files are not deleted and the cleanup goes to `docs/backlog.md`. The user first chose a database trigger for the files, but it was dropped: Supabase's docs say never to delete Storage data with SQL (it leaves orphaned files), and all 30 listing images point to one shared file, `seed/image001.webp`, which a row-based cleanup would delete for everyone. The check must run in a rolled-back transaction with a throw-away user, never by deleting a demo account.
- **Follow-ups:** Implement spec 16.

### 2026-12-28 — Spec 15 closed

- **Spec:** `specs/completed/15-listing-sellers`
- **Summary:** The user accepted the spec, so the folder moved from `specs/` to `specs/completed/`, unchanged. The entries below that say the spec is "still in `specs/`" are out of date as of this entry.
- **Key files:** `specs/completed/15-listing-sellers/specs.md`
- **Decisions / notes:** Nothing changed in the code or the database.
- **Follow-ups:** Spec 16: deleting sellers (cascade, bans, Storage cleanup).

### 2026-12-28 — Listing sellers implemented

- **Spec:** `specs/15-listing-sellers` (still in `specs/`, awaiting the user's acceptance)
- **Summary:** The 30 seed listings now belong to the five demo accounts, 6 each, and `listings.seller_id` is `not null`. No application code changed.
- **Key files:** `supabase/migrations/20261228131842_assign_listing_sellers.sql`, `types/database.ts` (`seller_id` is now `string`, required on insert)
- **Decisions / notes:**
  - The migration checks that `example-acc01` to `example-acc05@gmail.com` exist with profiles (raises a clear error otherwise), deals the listings with no seller out by id order to the accounts ordered by email, then sets `not null`. It matches by email, not id. Applied with the MCP `apply_migration` as `assign_listing_sellers`; the committed file is the same SQL with the server's version.
  - Verified live: each account owns exactly 6 (acc01 has ids 1, 6, 11, 16, 21, 26, and so on up to acc05 with 5, 10, … 30); 0 listings without a seller; the column is `is_nullable = NO`; an insert without a seller inside a block fails with a not-null violation. The advisor shows only the old leaked-password warning.
  - The foreign key is still `on delete set null`, so deleting a profile that owns listings now fails. The five demo accounts cannot be deleted until the next spec (cascade, bans, Storage cleanup).
  - `types/database.ts` was edited to match the generated types (only the three `seller_id` lines changed), because the committed file is Prettier-formatted and the generated one is not.
  - Production build: home page returns 200 with 10 listing images plus the 4 hero images. Typecheck, lint, 151 tests and build pass. `SignInForm.test.tsx` failed once in a full run (`toHaveAccessibleDescription`) and passed alone and on the rerun, so it may be flaky. `format:check` only warns about `.mcp.json`.
- **Follow-ups:** The user accepts the spec, then it moves to `specs/completed/`. Next: deletion rules (cascade, bans, Storage cleanup).

### 2026-12-28 — Spec 15 written (listing sellers)

- **Spec:** `specs/15-listing-sellers`
- **Summary:** Wrote the spec for linking the 30 seed listings to five demo seller accounts and making `listings.seller_id` `not null`. Nothing is implemented yet; this entry only records that the spec exists.
- **Key files:** `specs/15-listing-sellers/specs.md`
- **Decisions / notes:** Decided with the user: the sellers are `example-acc01` to `example-acc05@gmail.com` (all five already exist with profiles, checked read-only); the listings are split 6 each, dealt out in turn by listing id; `seller_id` becomes `not null`; the foreign key stays `on delete set null` for now, so deleting a seller is blocked until the next spec (cascade, bans, Storage cleanup), now planned as spec 16. The migration assigns by email, not by id, and raises a clear error if the five accounts are missing. Profile names stay `Member xxxxxx`. At the time of writing: 11 users, 30 listings, all with a null seller.
- **Follow-ups:** Implement spec 15, then spec 16 for deletion. The backlog's policy rename is still open.

### 2026-12-26 — Spec 14 closed

- **Spec:** `specs/completed/14-profile-on-sign-up`
- **Summary:** The user accepted the spec, so the folder moved from `specs/` to `specs/completed/`, unchanged. The entry below that says the spec is "still in `specs/`" is out of date as of this entry.
- **Key files:** `specs/completed/14-profile-on-sign-up/specs.md`
- **Decisions / notes:** After the test account was removed, the user signed up through the browser form and the live database showed a new profile named `Member d18798` (matching the first six characters of the user's id), with 6 users and 6 profiles. While testing, the user signed up a second time with the same email and saw "An account with this email already exists.", which reveals which emails are registered. That was not caused by this spec and was not changed; it is in `docs/backlog.md`.
- **Follow-ups:** Spec 15 (listing ownership). The sign-up error leak is in `docs/backlog.md`.

### 2026-12-26 — Profile on sign-up implemented

- **Spec:** `specs/14-profile-on-sign-up` (still in `specs/`, awaiting the user's acceptance)
- **Summary:** A trigger on `auth.users` now creates a `public.profiles` row for every new account, named `Member ` plus the first six characters of the user's id. The same migration filled in profiles for the 5 existing accounts. No application code changed.
- **Key files:** `supabase/migrations/20261226144302_create_profile_on_sign_up.sql`, `docs/nextjs-stack-rules.md`
- **Decisions / notes:**
  - `public.handle_new_user()` is `security definer` with `search_path = ''`, uses `on conflict (id) do nothing`, and has execute revoked from `public`, `anon` and `authenticated`. It is the only `security definer` function in the project.
  - Applied with the MCP `apply_migration` as `create_profile_on_sign_up`; the committed file is the same SQL and carries the version the server assigned.
  - Verified live: before 5 users and 0 profiles, after 5 and 5 with no user missing a profile and every name matching `Member xxxxxx`; the trigger is an enabled row-level `after insert`; the backfill re-run inserted 0 rows; an insert into `auth.users` inside a rolled-back block produced the right profile and left nothing behind; calling `/rest/v1/rpc/handle_new_user` as `anon` returns 404 (function not exposed); `anon` and `authenticated` have no execute privilege. A real sign-up through the Auth API (the call `supabase.auth.signUp` makes) returned a session and created `Member 5c78f2`, so the trigger works under the Auth system's own role. The advisor shows only the old leaked-password warning.
  - The regenerated types equal the committed `types/database.ts` (the function has no entry in `Functions`), so that file did not change.
  - The sign-up was made against the Auth API with curl, not by clicking through the browser form. The app's sign-up code was not changed.
- **Follow-ups:** The test account `spec14-signup-test@example.com` was deleted with the user's approval; its profile went with it through the cascade, leaving 5 users and 5 profiles. Spec 15 (listing ownership) is next.

### 2026-12-26 — Spec 14 written

- **Spec:** `specs/14-profile-on-sign-up`
- **Summary:** Wrote the spec for creating a `profiles` row automatically at sign-up with a database trigger on `auth.users`, plus a backfill in the same migration for the 5 accounts that have no profile. No screen or application code changes.
- **Key files:** `specs/14-profile-on-sign-up/specs.md`
- **Decisions / notes:** The default display name is `Member ` plus the first six characters of the user's id (not the email, because `profiles` is publicly readable and an email over 50 characters would break the name check and fail the sign-up). The backfill is SQL in the migration, not a separate script. Changing the name later needs no schema change, since the existing update policy allows it. The earlier plan for a single "listing ownership" spec is split: this spec is the profile trigger, and listing ownership (demo sellers, required `seller_id`, cascade) becomes spec 15.
- **Follow-ups:** Implement spec 14, then move it to `specs/completed/` only after the user accepts it.

### 2026-12-26 — Spec 13 closed

- **Spec:** `specs/completed/13-listings-database-and-storage`
- **Summary:** The user reviewed the implementation and accepted it, so the folder moved from `specs/` to `specs/completed/`, unchanged. The entry below that says the spec is awaiting acceptance is out of date as of this entry.
- **Key files:** `specs/completed/13-listings-database-and-storage/specs.md`
- **Decisions / notes:** Re-checked before closing: typecheck, lint, 151 tests in 33 suites and the production build pass; `format:check` shows only the old `.mcp.json` warning. The live database holds 30 active listings, 10 featured, 30 cover images (position 0), no listing with a seller, RLS on all three tables, and the seed object in the `listing-images` bucket. The review found no missing requirement. Deviations that were accepted as they are: `Listing` in `types/listing.ts` was changed in place instead of adding a separate listing-card type, and a second migration merged the public and owner read policies into one policy per role (same access, but the policy name "Sellers can read their listings" now also covers active rows).
- **Design change decided, not built:** The user does not want listings without a seller. Spec 14 should seed demo sellers, make `listings.seller_id` required, and delete a user's listings when their profile is deleted. See "Known gaps / next steps". Spec 13's "nullable `seller_id`" decision stays as the record of what was approved at the time.
- **Follow-ups:** Spec 14 (listing ownership). Small leftovers are in `docs/backlog.md`.

### 2026-12-14 — Listings database and Storage implemented

- **Spec:** `specs/13-listings-database-and-storage`
- **Summary:** Replaced the hardcoded listing feed with live Supabase data. Added `profiles`, `listings`, and ordered `listing_images` tables, RLS and Storage policies, 30 seeded listings, 10 featured listings, generated database types, EUR cent formatting, and a tested public `listing-images` seed object.
- **Key files:** `supabase/migrations/20261214205555_create_listings_database_and_storage.sql`, `supabase/migrations/20261214210850_consolidate_listing_read_policies.sql`, `types/database.ts`, `lib/listings/get-featured-listings.ts`, `lib/listings/format-eur-price.ts`, `components/listings/FeaturedListings.tsx`, `components/listings/ProductGrid.tsx`, `components/listings/GridCard.tsx`, `next.config.ts`
- **Decisions / notes:** Prices are stored as EUR cents, all 30 original numeric prices were relabelled as EUR demo values, seed listings are active with no seller, and the home page shows 10 featured rows ordered newest first. Live RLS checks passed for anonymous draft isolation, owner reads/writes, non-owner protection, owner-folder Storage uploads, and seed-folder write denial. Typecheck, lint, 151 tests, and build pass. The full format check has only the pre-existing `.mcp.json` warning. Production rendering returned 200 with 10 Supabase-backed cards; at a narrow viewport all 10 images loaded and there was no horizontal overflow. The advisor now shows only the pre-existing leaked-password warning and an informational unused category FK index retained for future category filtering.
- **Follow-ups:** The user reviews and accepts the implementation before the spec moves to `specs/completed/`. A temporary `spec13-storage-uploader` Auth row created for the binary seed upload is soft-deleted and banned, and its temporary Storage policy is set to always deny because the MCP server required explicit confirmation for a hard delete/drop; remove both through the dashboard when desired. The next work is listing detail/category browsing, then the seller profile/create-listing flow.

### 2026-12-14 — Spec 13 written

- **Spec:** `specs/13-listings-database-and-storage`
- **Summary:** Wrote the implementation contract for replacing the 30 hardcoded listings with Supabase data and Storage. It defines a minimal `profiles`, `listings`, and ordered `listing_images` model, RLS and owner-scoped Storage policies, EUR integer-cent prices, all 30 seed rows, 10 featured items, a reusable demo image upload, generated types, the server-side featured query, and the required frontend wiring and tests.
- **Key files:** `specs/13-listings-database-and-storage/specs.md`
- **Decisions / notes:** The read-focused MVP uses Supabase Storage, supports multiple images, keeps profile data to `display_name`, uses `draft`/`active`/`sold`, stores EUR as cents, and selects the home feed with `is_featured`. Seed rows intentionally have no seller because no fake Auth user is needed; new application rows are owner-scoped through RLS. Category, detail, create-listing, search, and checkout flows remain out of scope.
- **Follow-ups:** Implement spec 13, then move the spec to `specs/completed/` only after the user accepts the result.

### 2026-12-14 — Spec 12 closed

- **Spec:** `specs/completed/12-categories-from-db`
- **Summary:** The user accepted the spec after reviewing it as working, so the folder moved from `specs/` to `specs/completed/`, unchanged. The entry below that says the spec is "still in `specs/`" is out of date as of this entry.
- **Key files:** `specs/completed/12-categories-from-db/specs.md`
- **Decisions / notes:** Re-checked before moving: typecheck (exit 0), lint, 135 tests in 31 suites and `format:check` (only the old `.mcp.json` warning) all pass. No hardcoded `CATEGORIES` list remains. The live `categories` table has nine rows, but position 3 is "Books" (slug `books`), not "Designer" as in the old hardcoded list. The user changed it on purpose in the Supabase dashboard to confirm the bar is linked to the table. The category names are placeholders, so at the user's request the spec was edited to drop the fixed names (seed list, "same nine categories"). No test or component depends on a category name. The build and browser check were not re-run in this task.
- **Follow-ups:** none.

### 2026-12-05 — Navbar categories from the database

- **Spec:** `specs/12-categories-from-db` (still in `specs/`, awaiting the user's acceptance). The spec was written in this task from the user's request, with defaults for the open details.
- **Summary:** The category bar no longer hardcodes its nine names. They live in a new `public.categories` table in Supabase, and the header reads them on the server. The page looks the same.
- **Key files:** `lib/categories/get-categories.ts` (+ test), `types/category.ts`, `components/layout/CategoryBar.tsx` (now takes a `categories` prop, + test), `components/layout/Header.tsx` (now async, + test).
- **Decisions / notes:**
  - **Table:** `id` (bigint identity), `name`, `slug`, `position` (all unique), `created_at`. RLS is on, with a `select` policy and grant for `anon` and `authenticated` only, so the app cannot write. Seeded with the nine categories in the old order. Applied with the MCP `apply_migration` (`create_categories_table`). There is no `supabase/migrations` folder in the repo, so the SQL lives only in Supabase's migration history.
  - `getCategories` returns `[]` on any error, like `isSignedIn`. `CategoryBar` renders nothing for an empty list, so a failed read hides the bar instead of breaking the page.
  - `Header` is now an async Server Component. `Header.test.tsx` awaits it and mocks `Navbar` and `getCategories`.
  - Links are still `href="#"`. `slug` is there for later category pages.
  - Generated database types were not added: it would mean typing the Supabase clients, so `Category` is written by hand for now.
  - Security advisor shows one warning, unrelated to this work: leaked password protection is off (an Auth setting the user changes in the dashboard).
  - Checks: typecheck, lint, 135 tests and build pass. `format:check` only warns about `.mcp.json`. Against the production build, the home page HTML lists the nine categories in order. Not looked at in a browser.
- **Follow-ups:** The user accepts the spec, then it moves to `specs/completed/`. The landing page's "Shop by category" chips (`CategoryChips`) are still hardcoded and were out of scope.

### 2026-12-05 — Spec 11 closed

- **Spec:** `specs/completed/11-field-error-popovers`
- **Summary:** The user accepted the field error balloons, so the spec folder moved from `specs/` to `specs/completed/`, unchanged. The two entries below that say the spec is "still in `specs/`" are out of date as of this entry.
- **Key files:** `specs/completed/11-field-error-popovers/specs.md`
- **Decisions / notes:** The final behaviour is the one in the entry "Field error balloons hide on typing, with a short animation": the balloon stays until the user types, with a 150ms animation. Not checked by eye: 360px, 390px, 430px and 200% zoom, and the sign-in Password balloon possibly covering "Forgot password?" on narrow screens.
- **Follow-ups:** Those unchecked widths, added to `docs/backlog.md`.

### 2026-12-04 — Field error balloons hide on typing, with a short animation

- **Spec:** `specs/11-field-error-popovers` (still in `specs/`). This supersedes the 2-second auto-hide in the entry below. The spec was updated to match, because the user asked for the change.
- **Summary:** The balloon now stays until the user types in that field, instead of hiding after 2 seconds. It shows and hides with a 150ms animation: it rises about 4px while fading in, and drops about 4px while fading out. Reduced motion skips the animation.
- **Key files:** `components/auth/FieldErrorPopover.tsx` (now a plain component with an `isVisible` prop), `EmailField.tsx` (now a Client Component), `PasswordInput.tsx`, `lib/auth/useDismissibleFieldError.ts`, `app/globals.css` (`--animate-field-error-in` and its keyframes), and the tests for each.
- **Decisions / notes:**
  - `FIELD_ERROR_DURATION_MS` and the timer are gone. The only effect left in this feature is the focus move.
  - Typing is detected with `onChange` on the input. The balloon shows again on the next submit, even with the same message, because the forms pass the action state as `errorToken` and the hook resets when it changes.
  - The input keeps `aria-invalid` and its red border after the balloon hides. The hidden balloon stays in the DOM at zero opacity, so `aria-describedby` still works.
  - Checked in Edge against the production build at 1280px: both balloons stay after 1.5s, typing in email hides only the email balloon, and a resubmit shows it again (opacity was 0.34 partway through the animation). The button does not move.
  - Typecheck, lint and 129 tests pass. The production build was made before the browser check. `format:check` only warns about `.mcp.json`.
- **Follow-ups:** The user approves the look, then the spec moves to `specs/completed/`.

### 2026-12-04 — Field error popovers implemented

- **Spec:** `specs/11-field-error-popovers` (still in `specs/`, awaiting the user's acceptance of the look)
- **Summary:** Field errors on `/sign-in` and `/sign-up` now show as a balloon above the input with an arrow pointing down, instead of text below it. It fades after 2 seconds. Messages, validation and the `AuthAlert` are unchanged.
- **Key files:** `components/auth/FieldErrorPopover.tsx` (+ test), `EmailField.tsx`, `PasswordInput.tsx`, `SignInForm.tsx`, `SignUpForm.tsx` (+ test), `lib/auth/useFocusFirstInvalidField.ts`. Deleted: `components/auth/FieldError.tsx`.
- **Decisions / notes:**
  - **Change the duration** with `FIELD_ERROR_DURATION_MS` (2000) at the top of `FieldErrorPopover.tsx`.
  - Hand-made absolutely positioned balloon, no library (the user chose this over Base UI Popover). Colours: `bg-surface`, `border-error`, `text-error`, `shadow-card`. Contrast of `text-error` on `bg-surface` was not measured with a tool.
  - After it fades the element stays in the DOM at `opacity-0` with `pointer-events-none` and `data-state="hidden"`, not as `sr-only` as the spec said, so `aria-describedby` still works and the fade can animate. The inputs keep `aria-invalid` and the red border.
  - The timer restarts on every submit: the forms pass the action state as `errorToken`, and the popover resets when that object (or the message) changes.
  - Focus moves to the first `[aria-invalid="true"]` field after a failed submit, in `useFocusFirstInvalidField`.
  - **Spec 10 change:** the sign-up password hint ("Use at least 8 characters.") is now always shown. Hiding it while a password error showed moved the submit button up by 26px, which is the shift this spec removes. For a `weak_password` error the field's description reads the error and then the hint.
  - Checked in Edge against the production build at 1280px and 500px (Playwright, set up in the scratchpad): the balloons sit above their fields as in the reference image, don't overlap, the submit button does not move, no sideways scroll, focus lands on the email field, and both balloons are `hidden` after about 3 seconds. 360px, 390px, 430px and 200% zoom were not checked.
  - Typecheck, lint, 127 tests and build pass. `format:check` only warns about `.mcp.json` (already unformatted).
- **Follow-ups:** The user approves the look, then the spec moves to `specs/completed/`. On sign-in, the Password balloon may sit over the "Forgot password?" link on narrow screens. Check it by eye.

### 2026-12-04 — Spec 11 written (field error popovers)

- **Spec:** `specs/11-field-error-popovers`
- **Summary:** Wrote the spec for showing the auth forms' field errors as a balloon that points up at the field, instead of text under it, so the layout does not shift. Nothing is implemented yet; this entry only records that the spec exists.
- **Key files:** `specs/11-field-error-popovers/specs.md`
- **Decisions / notes:** The balloon is absolutely positioned (no popover library), covers field errors only (the `AuthAlert` stays), keeps the error text from spec 10, and moves focus to the first invalid field after a failed submit. `FieldError` is to be replaced, not kept alongside. Decided with the user: the balloon sits above the input with its arrow pointing down (from their reference image), it hides after 2 seconds (constant `FIELD_ERROR_DURATION_MS` in `FieldErrorPopover.tsx`), it uses existing tokens (`bg-surface`, `border-error`, `text-error`), and there is no balloon in the design canvas. After it hides, the message stays in the DOM as `sr-only` and the input stays invalid.
- **Follow-ups:** Implement it. No open questions.

### 2026-12-04 — Spec 10 closed

- **Spec:** `specs/completed/10-email-password-auth`
- **Summary:** The user accepted email and password auth, so the spec folder moved from `specs/` to `specs/completed/`, unchanged. The entries below that say the spec is "still in `specs/`" are out of date as of this entry.
- **Key files:** `specs/completed/10-email-password-auth/specs.md`, `docs/backlog.md`
- **Decisions / notes:** The two Supabase variables are safe to show: the project URL and the `sb_publishable_` key are public by design, so the Vercel warning about `NEXT_PUBLIC_` is ignored and the names stay. The user is adding them to Vercel and will redeploy. Still open for the user: check `/api/health/supabase` on the deployed site, and set Supabase's Site URL to the Vercel domain before the email-code spec.
- **Follow-ups:** The 390px check of the "Sign out" button (see `docs/backlog.md`), and Zod (backlog). Next specs: email-code confirmation, forgot password, route protection.

### 2026-12-04 — Email and password auth verified against the real project

- **Spec:** `specs/10-email-password-auth` (still in `specs/`, awaiting the user's acceptance). This supersedes the "manual check pending" notes in the entry below.
- **Summary:** After the user turned "Confirm email" off and set the minimum password length to 8, the whole flow was run in Edge against the dev server and the real Supabase project: sign up, signed-in header, reload, sign out, wrong and right password, empty form, duplicate email. All passed. The test user (the user's own address, with their approval) was deleted, and `auth.users` is empty again.
- **Key files:** `components/auth/SignUpForm.tsx` (+ test), `specs/10-email-password-auth/specs.md`
- **Decisions / notes:**
  - Verified error codes: `invalid_credentials` (400), `user_already_exists` (422), `weak_password` (422, "at least 8 characters"), alongside the ones already recorded. The spec's table is updated.
  - Found while checking by eye: on sign-up a short password showed "Use at least 8 characters." twice (error and hint). The hint now hides while a password error shows, and the field is described by the error only. Fixed with a test.
  - Supabase's session cookies (`sb-…-auth-token`) are not `httpOnly`. That is how `@supabase/ssr` sets them, because the browser client reads them. Not a change to make here.
  - The browser check used Playwright with the installed Edge, set up in the scratchpad outside the repo. The signed-in header was checked at 1280px only. The 390px layout of the "Sign out" button was not checked by eye (headless Edge has a minimum window width), and is added to `docs/backlog.md`.
  - Next's invisible route announcer also has `role="alert"`. Browser tests that look for the form alert must match it by text, or they pick the announcer.
  - Checks: typecheck, lint, 122 tests, and build pass.
- **Follow-ups:** The user accepts the spec, then it moves to `specs/completed/`. Next specs: email-code confirmation, forgot password, route protection.

### 2026-12-04 — Email and password auth implemented (manual check pending)

- **Spec:** `specs/10-email-password-auth` (still in `specs/`: the live check against Supabase is not done and the user has not accepted it)
- **Summary:** `/sign-up` and `/sign-in` now work through Server Actions and Supabase SSR cookie sessions. The header shows "Sign out" instead of "Sign in" when signed in, and sign out works. No database changes: users live in `auth.users`.
- **Key files:** `lib/auth/actions.ts` (`signUp`, `signIn`, `signOut`), `validate-credentials.ts`, `map-auth-error.ts`, `is-signed-in.ts` (each with a test), `types/auth.ts`, `components/auth/SignInForm.tsx`, `SignUpForm.tsx`, `EmailField.tsx`, `PasswordInput.tsx`, `AuthAlert.tsx`, `FieldError.tsx`, `components/layout/Navbar.tsx`, `SignOutButton.tsx`, `components/ui/icons/AlertCircleIcon.tsx`
- **Decisions / notes:**
  - Checks pass: typecheck, lint, 122 tests, build. `format:check` only warns about `.mcp.json`, which was already unformatted and is not part of this work.
  - **Not yet verified against the real project:** the Supabase dashboard still has "Confirm email" ON (a real sign-up returned `over_email_send_rate_limit`, which means Supabase tried to send a confirmation email) and the minimum password length is the default 6 (a 5-character password was rejected with "at least 6 characters"). The user must turn "Confirm email" off and set the minimum to 8; the MCP tools cannot change Auth settings. Until then, sign-up cannot sign anyone in. If Supabase returns no session, the app shows "Your account was created, but you are not signed in yet. Try signing in." rather than pretending it worked.
  - Verified error codes: `weak_password` (422), `email_address_invalid` (400, Supabase rejects `example.com` addresses), `over_email_send_rate_limit` (429). `email_address_invalid` was not in the spec and was added to the mapper. `invalid_credentials` and `user_already_exists` are still unverified. The spec's error table was updated.
  - The wrong-password message uses the design's wording ("That email and password don't match. Check them and try again."), not the spec's first draft.
  - A "user already exists" error and weak/invalid email errors are shown on the field, not in the alert. Sign-in keeps one generic alert.
  - All routes are now dynamic (`ƒ` in the build output), as expected: the header reads cookies and `cacheComponents` is off. This includes the home page.
  - `Navbar` is async. `Header.test.tsx` mocks `Navbar` because jsdom cannot render an async Server Component nested in another component. `Navbar.test.tsx` awaits it directly.
  - The sign-up page no longer says a 6-digit code is emailed.
  - Supabase's default email sender allows 2 emails per hour. Keep that in mind for the confirmation spec (custom SMTP).
  - No test user was created: the real sign-ups were rejected or rate limited, and `auth.users` is empty.
- **Follow-ups:** The user turns "Confirm email" off and sets the minimum password length to 8. Then run the manual check from the spec (sign up, header shows "Sign out", reload keeps the session, sign out, wrong then right password, duplicate email, delete the test user), verify `invalid_credentials` and `user_already_exists`, and have the user accept the spec before moving it to `specs/completed/`.

### 2026-12-04 — Spec 10 written (email and password auth)

- **Spec:** `specs/10-email-password-auth`
- **Summary:** Wrote the spec for real email and password authentication with Supabase SSR: Server Actions for sign up, sign in and sign out, a hand-written validator, error mapping, wired forms, and a header that shows "Sign out" when signed in. Nothing is implemented yet; this entry only records that the spec exists.
- **Key files:** `specs/10-email-password-auth/specs.md`, `docs/backlog.md`
- **Decisions / notes:** Decided with the user: no email confirmation yet (the 6-digit code is the next spec), no table of our own (only `auth.users`), no Zod yet (added to `docs/backlog.md`), and scope limited to the header signed-in state plus sign out. The user must turn "Confirm email" off and set the minimum password length to 8 in the Supabase dashboard (not possible through the MCP tools). Supabase's error codes (`invalid_credentials`, `user_already_exists`, `weak_password`) are not listed in the docs and must be verified against the real project when implementing. Reading cookies in the header will make every page dynamic, because `cacheComponents` is off.
- **Follow-ups:** Implement the spec. The MCP Supabase connection was checked read-only: the `public` schema is empty.

### 2026-12-04 — Spec 09 closed

- **Spec:** `specs/completed/09-auth-screens`
- **Summary:** The user accepted the sign-in and sign-up screens, so the spec folder moved from `specs/` to `specs/completed/`, unchanged. The 390px visual check was not done and is tracked in `docs/backlog.md`.
- **Key files:** `specs/completed/09-auth-screens/specs.md`, `docs/backlog.md`
- **Decisions / notes:** The earlier entries that say the spec is "still in `specs/`" are out of date as of this entry.
- **Follow-ups:** The 390px check (see `docs/backlog.md`).

### 2026-12-04 — Added docs/backlog.md

- **Spec:** none
- **Summary:** Created `docs/backlog.md`, a list of small deferred items that are not part of a spec. First item: check the sign-in and sign-up pages at 390px (deferred from spec 09, not a blocker).
- **Key files:** `docs/backlog.md`
- **Decisions / notes:** Backlog items are removed once done, and mentioned in the progress entry for that work. `AGENTS.md` already tells agents to read every file in `docs/`, so no change was needed there. `specs/09-auth-screens` is still in `specs/` until the user says to move it.
- **Follow-ups:** none.

### 2026-12-04 — Removed the navbar current-page underline

- **Spec:** none (small follow-up to `specs/09-auth-screens`)
- **Summary:** Removed the "current page" underline from the navbar, and the `NavLink` / `usePathname` code added just before for it. The user does not want to show the current page, because many pages are not in the navbar and it could confuse people. This supersedes the previous entry ("Navbar current-page underline follows the route") and the "Browse is marked as current" notes in the spec 09 and header entries.
- **Key files:** `components/layout/Navbar.tsx`, `Navbar.test.tsx` (deleted: `NavLink.tsx`, `NavLink.test.tsx`)
- **Decisions / notes:** "Browse" and "Sign in" are plain links again, with no `aria-current`. "Browse" is `href="#"` again. "Sign in" still goes to `/sign-in`. The hover underline on the links stays as normal hover feedback. The category bar's own current-item underline was not touched.
- **Follow-ups:** none.

### 2026-12-04 — Navbar current-page underline follows the route

- **Spec:** none (small follow-up to `specs/09-auth-screens`)
- **Summary:** The navbar underline now moves between "Browse" and "Sign in" depending on the page. Before, "Browse" was hardcoded as current.
- **Key files:** `components/layout/NavLink.tsx` (+ test), `components/layout/Navbar.tsx`, `Navbar.test.tsx`
- **Decisions / notes:** `NavLink` is a small Client Component that compares `usePathname()` with its `href` and sets `aria-current="page"` (no `useState`, since the path is already the source of truth). `Navbar` stays a Server Component. "Browse" now links to `/` (was `#`). On `/sign-up` no link is underlined. Use `NavLink` for future navbar links. "Sell" is a `Button`, so it is not affected.
- **Follow-ups:** none.

### 2026-12-04 — Sign in and sign up screens (visual only)

- **Spec:** `specs/09-auth-screens`
- **Summary:** Added the `/sign-in` and `/sign-up` pages from the Wontid design, with no logic. The header's "Sign in" link now goes to `/sign-in`, and the two pages link to each other. The buttons do nothing yet.
- **Key files:** `app/sign-in/page.tsx`, `app/sign-up/page.tsx` (each with a test), `components/auth/AuthFrame.tsx`, `AuthCard.tsx`, `EmailField.tsx`, `SignInForm.tsx`, `SignUpForm.tsx`, `PasswordInput.tsx` (+ test), `components/ui/icons/EyeIcon.tsx`, `EyeOffIcon.tsx`, `components/layout/Navbar.tsx`
- **Decisions / notes:**
  - The pages use the site's normal header (with the category bar) and footer, as the user chose, not the design's slimmer ones. So the header's "Browse" link still shows as the current page on these pages, and "Sign in" is not marked as current.
  - `PasswordInput` is the only Client Component. It wraps `Input` with a show/hide button (`aria-label` "Show password" / "Hide password", `aria-pressed`).
  - The forms are `<form noValidate>` with no action, and the buttons are `type="button"`, so nothing is submitted. "Forgot password?", Terms, and Privacy are `href="#"`.
  - Not built: the Verify email screens, and the sign-in error alert (both in the design).
  - Arbitrary values with comments: `0.06em` and `-0.02em` letter spacing, `14ch` and `34ch` widths, the fluid title `clamp`, the 17px mobile lede, and the 26px mobile card heading. The 900px breakpoint matches the hero.
  - Checked in Edge at 1280px against the design: frame, copy, card, fields, and links match. 390px was not checked by eye (headless Edge has a minimum window width). The spec is still in `specs/`, awaiting user acceptance.
- **Follow-ups:** Check both pages by eye at 390px. Auth logic (Supabase sign-in, sign-up, email code, error alert, route protection) needs its own spec.

### 2026-11-27 — Supabase integration

- **Spec:** `specs/08-supabase-integration`
- **Summary:** Connected the app to the new Supabase project. Added the client helpers, a session-refreshing `proxy.ts`, a `/api/health/supabase` check, and the Supabase agent skills, and updated the stack rules (Supabase replaces the `localhost:8000` backend and Clerk). The landing page is unchanged.
- **Key files:** `lib/supabase/env.ts`, `client.ts`, `server.ts`, `proxy.ts`, `check-connection.ts` (+ test), `proxy.ts` (root), `app/api/health/supabase/route.ts` (+ test), `.env.example`, `docs/nextjs-stack-rules.md`
- **Decisions / notes:**
  - The shadcn block (`@supabase/supabase-client-nextjs`) generated `lib/client.ts`, `lib/middleware.ts`, and `lib/server.ts`, used `!` on env values, and redirected signed-out visitors to `/auth/login`. These were rewritten into `lib/supabase/` per the project rules, and the redirect was removed. The CLI also added `"@supabase": "https://supabase.com/ui/r/{name}.json"` to `registries` in `components.json`, and wrote the two env variables to `.env.local`.
  - The proxy fails open: if Supabase is unreachable or the env variables are missing, the request passes through unchanged. Checked with a bad URL: `/` still returned 200.
  - The connection check calls `GET {url}/auth/v1/health` with the publishable key rather than a query, because there are no tables yet. Checked manually: `{"ok":true}` (200) with the real project, `{"ok":false}` (503) with a bad URL.
  - `.gitignore` allows `.env.example` (`!.env.example`). `.env.local` holds the real values and is ignored.
  - Agent skills (`supabase`, `supabase-postgres-best-practices`) were installed into `.agents/skills/`, with symlinks in `.claude/skills/` and a `skills-lock.json`. The files are plain documentation (no scripts). The symlinks point at absolute paths on this machine, so they may not work if the repo is cloned elsewhere. `.agents`, `.claude`, and `skills-lock.json` were added to `.prettierignore`.
  - `getClaims()` is called in the proxy to refresh the session, but there are no signed-in users yet, so session refresh itself is untested.
  - The spec folder is still in `specs/`, not `specs/completed/`, because the spec says to move it only once the user accepts the work.
- **Follow-ups:** See "Known gaps / next steps". Next specs: database schema and RLS, auth screens, real listings.

### 2026-11-27 — Spec 08 written (Supabase integration)

- **Spec:** `specs/08-supabase-integration`
- **Summary:** Wrote the spec and step-by-step plan for connecting the app to the new Supabase project. Nothing is implemented yet; this entry only records that the spec exists.
- **Key files:** `specs/08-supabase-integration/specs.md`
- **Decisions / notes:** Two stack decisions made with the user: the frontend talks to Supabase directly (the `localhost:8000` backend rule goes away), and Supabase Auth replaces Clerk. Both are applied to `docs/nextjs-stack-rules.md` when the spec is implemented, not yet. The spec covers packages, the shadcn block, env files (`.env.local` plus a committed `.env.example`), `lib/supabase/` client helpers, a `proxy.ts` for session refresh (Next 16 name for middleware), a `/api/health/supabase` check, the agent skills, and the docs update. Schema, RLS, auth screens, and real listings are out of scope.
- **Follow-ups:** Implement the spec. Add the two `NEXT_PUBLIC_SUPABASE_*` variables to Vercel and redeploy. Answer the two open questions (proxy failure mode, Supabase Storage).

### 2026-11-26 — Fix Vercel font build error

- **Spec:** none
- **Summary:** Vercel's Turbopack build failed with 14 "Can't resolve `@vercel/turbopack-next/internal/font/google/font`" errors, all in the Source Sans 3 `@font-face` rules (weights 400 and 600). Removed the explicit `weight` option so Source Sans 3 loads as one variable font, as Fraunces already does.
- **Key files:** `app/layout.tsx`
- **Decisions / notes:** The local build passed before and after the change, so the cause on Vercel was not reproduced. This is a best-guess fix. If it still fails on Vercel, clear the build cache and redeploy, or build with `next build --webpack`.
- **Follow-ups:** Confirm the next Vercel deploy succeeds.

### 2026-11-26 — Mobile version of the landing page

- **Spec:** `specs/07-mobile-version`
- **Summary:** Restyled the landing page below 768px to match the mobile design. From 768px up, the layout is unchanged.
- **Key files:** `components/layout/Navbar.tsx`, `SearchBox.tsx`, `CategoryBar.tsx`, `Footer.tsx` (and its test), `components/home/Hero.tsx`, `CategoryChips.tsx`, `HowItWorks.tsx`, `ClosingBand.tsx`, `components/listings/FeaturedListings.tsx`, `ProductGrid.tsx`, `GridCard.tsx`, `app/globals.css` (new `--text-section-sm` token, 1.75rem)
- **Decisions / notes:**
  - On mobile: no "Browse" link, shorter search placeholder, stacked full-width hero buttons, "Shop by category" hidden, 2-column compact cards without the condition tag, step numbers beside the text, two-column footer.
  - The category bar is a sideways-scrolling row whose items never shrink, so the last visible one is cut off at the edge. Focus outlines are drawn inside the links so the row does not clip them.
  - The search placeholder is a single space plus two spans (mobile and desktop text) shown with `peer-placeholder-shown`, so the field stays a Server Component. The text is `aria-hidden`; the accessible name still comes from the label.
  - The footer data has a `visibility` field (`all`, `mobile`, `desktop`). "Seller guide" and "Fees" exist twice in the DOM, once in the mobile groups and once in "Sell", and each copy is `display: none` at the other width. Footer tests run in jsdom without CSS, so they expect the mobile copies in the Shop and Help lists too.
  - Combining `max-md:hidden` with `max-md:inline-flex` on the same link lets the later CSS rule win, so the tap-target classes are applied to "Sign in" only.
  - Checked in Edge at 390px (page in an iframe, since headless Edge has a minimum window width): header, hero, listings, steps, band, and footer match the design. 360px, 375px, 430px and 767px were not checked by eye.
- **Follow-ups:** Check the page by eye at 360px, 375px, 430px and 767px, and that the category bar scrolls on a real touch device.

### 2026-11-26 — Spec 07 written (mobile version of the landing page)

- **Spec:** `specs/07-mobile-version`
- **Summary:** Wrote the spec for matching the Wontid mobile design (the "Landing page · mobile" artboard, `Mobile.dc.html`). Nothing is implemented yet; this entry only records that the spec exists.
- **Key files:** `specs/07-mobile-version/specs.md`
- **Decisions / notes:** Mobile means below 768px, and the desktop layout must not change. Main differences from today: no "Browse" link and a shorter search placeholder in the header, tighter hero with stacked full-width buttons, "Shop by category" hidden, 2-column compact featured cards without the condition tag, step numbers beside the text, and a two-column footer with no "Sell" group (its links move into Shop and Help). The logo icon stays.
- **Follow-ups:** Implement it. The three open questions are answered: category chips hidden on mobile, all 30 listings kept, logo icon kept. The spec also requires the header's category bar to stay a horizontally scrollable row, with a cut-off item at the edge as the hint and the last item fully reachable.

### 2026-11-26 — Landing info sections and footer

- **Spec:** `specs/06-landing-info-and-footer`
- **Summary:** Added "How it works" (three numbered steps), the closing band, and the site footer. The Wontid landing page is now complete: header, hero, shop by category, featured listings, how it works, closing band, footer.
- **Key files:** `components/home/HowItWorks.tsx`, `ClosingBand.tsx`, `components/layout/Footer.tsx` (each with a test), `app/page.tsx`, `app/layout.tsx`, `app/globals.css`
- **Decisions / notes:**
  - `Footer` is rendered by the root layout after the page content, so it shows on every page. It has three labelled `nav`s (Shop, Sell, Help). All its links are `#`.
  - The copyright year comes from `new Date().getFullYear()` in a Server Component. The home page is prerendered, so the year is fixed at build time and only updates on the next deploy.
  - Added a `--leading-heading` token (1.15). Headings that use a Tailwind text size otherwise take Tailwind's line height rather than the design's 1.15. It is used on the step titles, the footer column headings, and the "Shop by category" heading.
  - Checked in Edge at 1280px and 390px against a static copy of the design. The lower part of the page is within about 4px of the design's height on desktop and about 11px on mobile. The grain overlay from the design was left out, as planned.
  - The footer sits at the bottom of the page through the layout's flex column and `flex-1` on `main`. It was not tested on a genuinely short page, because the only other route is Next's default 404, which has its own full-height layout.
- **Follow-ups:** The design is now fully implemented apart from the paper-grain overlay and the real photos and routes. See "Known gaps / next steps".

### 2026-11-26 — Landing hero and shop by category

- **Spec:** `specs/05-landing-hero-and-categories`
- **Summary:** Added the hero (dashed frame, headline, two buttons, tilted four-card collage) and the "Shop by category" chip row. The home page now reads: header, hero, shop by category, featured listings.
- **Key files:** `components/home/Hero.tsx`, `CollageCard.tsx`, `CategoryChips.tsx` (with tests), six chip icons in `components/ui/icons/` (`DressIcon`, `JacketIcon`, `DenimIcon`, `ShoeIcon`, `BagIcon`, `AccessoriesIcon`), `app/page.tsx`, `app/layout.tsx`, `app/globals.css`
- **Decisions / notes:**
  - All four collage cards use `/image001.webp` with empty alt text. The collage is a `role="group"` labelled "A pinned-up display of example listings". `CollageCard` is separate from `GridCard`, because it is not a link and has no body.
  - "Start browsing" links to `#featured` (the design does the same, and the section exists), not `#` as the spec said. "List an item" and the category chips use `#`.
  - Fraunces is now loaded with its optical-size axis (`axes: ["opsz"]`, weights default to the full range). Without it, large headings were wider than the design's. This changes spec 02's font setup.
  - `--text-hero--line-height` changed from 1.1 to 1.15. The design system sheet says 1.1, but the landing page (the real hero) uses 1.15 and was matched.
  - Arbitrary values with comments: the 900px breakpoint, 1.5deg tilts, `0.06em` and `-0.02em` letter spacing, `14ch` and `36ch` widths.
  - Checked in Edge at 1280px and 390px against a static copy of the design. Layout, wrapping and spacing match within a few pixels, apart from the sample photos replacing the design's placeholder tiles.
  - The dev server (`next dev`) can show stale CSS for a moment after `globals.css` changes. A production build showed the correct styles.
- **Follow-ups:** Spec 06 (how it works, closing band, footer) is next.

### 2026-11-26 — Listings restyled to Wontid

- **Spec:** `specs/04-listings`
- **Summary:** Restyled the product card and grid to the Wontid design, added a "Featured listings" section around the grid, and changed the 30 sample listings to carry a brand and New/Sale badges. The home page now shows the header and the featured section.
- **Key files:** `components/listings/GridCard.tsx`, `ProductGrid.tsx`, `FeaturedListings.tsx` (each with a test), `types/listing.ts`, `app/page.tsx`
- **Decisions / notes:**
  - `Listing` gained `brand` (required) and `badge?: ListingBadge` (`"new" | "sale"`). Brands were split out of the old titles. The 5 "New with tags" listings have the New badge and 6 others (ids 3, 7, 11, 15, 20, 27) have the Sale badge. All images are still `/image001.webp`.
  - The card is now one `next/link` (`href="#"`) instead of an `article`. The image has empty alt text because the title names the listing. Condition shows as a `Tag` below the price row.
  - `ProductGrid` is now a `ul` of `li`s with 1, 2 (from 600px), and 4 (from 1024px) columns, and no longer a labelled region. `FeaturedListings` is the labelled region (`id="featured"`).
  - The Sale badge is only a label. There is no sale price or original price, because the design has none. A later task can add that to `Listing` and the card.
  - The image hover zoom was dropped, and the whole card lifts 2px on hover instead, as in the design (skipped with reduced motion).
  - Checked in Edge at 1280px and 390px. The design copy used for comparison renders its cards as template text, so the card was judged on structure and styles rather than pixel by pixel.
- **Follow-ups:** "Featured listings" shows all 30 listings, which is long for a "featured" section. Specs 05 and 06 are next.

### 2026-11-26 — Visual check of specs 02 and 03

- **Spec:** `specs/02-design-foundation`, `specs/03-header`
- **Summary:** Compared the running app with the design in Edge (Playwright driving the installed Edge, set up outside the repo) at 1280px and 390px wide. The header, buttons, tags, badges, and inputs match the design. The header's mobile layout was adjusted: the nav and link gaps are tighter below 768px so the logo, links, and "Sell" fit on one row with the kept logo icon.
- **Key files:** `components/layout/Navbar.tsx`
- **Decisions / notes:** Known differences: the logo icon (kept on purpose), and the header is about 2px taller than the design. The 390px row is tight, and narrower phones wrap the links to a second row. This supersedes the "not compared visually" follow-up in the two entries below.
- **Follow-ups:** none.

### 2026-11-26 — Header restyled to Wontid

- **Spec:** `specs/03-header`
- **Summary:** Replaced the fixed navbar and category bar with one sticky `Header` (navbar, search, category sub-nav) in the Wontid look, visible at all widths. Removed the home page's offset for the old fixed header.
- **Key files:** `components/layout/Header.tsx`, `Navbar.tsx`, `SearchBox.tsx`, `CategoryBar.tsx` (with tests), `components/ui/icons/SearchIcon.tsx`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css` (`scrollbar-hidden` utility)
- **Decisions / notes:** `SearchBox` is now a Server Component (focus styling is CSS only). It is a `div role="search"`, not a `<form>`, so Enter does not reload the page until real search exists. The "Sell Now" button and account icon became "Sell" (`Button` link) and a "Sign in" link. The category nav is labelled "Categories" (was "Browse categories"). "Browse" is hardcoded as the current page. The home page still has `bg-zinc-50` until spec 04.
- **Follow-ups:** specs 04 to 06.

### 2026-11-26 — Design foundation (Wontid tokens, fonts, UI components)

- **Spec:** `specs/02-design-foundation`
- **Summary:** Renamed the app to Wontid (tab title `Wontid — Circular Fashion Marketplace`), added the brand tokens in `app/globals.css`, loaded Fraunces and Source Sans 3 with `next/font/google`, set up shadcn, and built `Button`, `Input`, `Tag`, and `Badge`.
- **Key files:** `app/globals.css`, `app/layout.tsx`, `components/ui/button.tsx`, `input.tsx`, `badge.tsx`, `Tag.tsx` (each with a test), `lib/utils.ts`, `components.json`
- **Decisions / notes:**
  - shadcn (base-nova style, on `@base-ui/react`) was initialised with the CLI and its generated colour variables, dark mode, and the `cn`, `lucide-react`, `class-variance-authority`, `tw-animate-css`, and `shadcn` packages were removed. `cn` is `clsx` plus `tailwind-merge`. `Button`, `Input`, and `Badge` were then rewritten to the design. shadcn files keep the CLI's lowercase names. `Tag.tsx` is PascalCase per the personal rules.
  - Tokens use `@theme static`, so the utilities are `bg-primary`, `text-text`, `text-text-muted`, `bg-bg`, `bg-surface`, `border-border`, `text-on-primary`, `bg-highlight`, `bg-secondary`, `text-error`, `shadow-card`, `shadow-hover`, `font-heading`, `font-body`. The `secondary` token is Dusty Rose, not shadcn's neutral secondary.
  - The design's text scale names differ from Tailwind's: design "lg" (1.25rem) is `text-xl`, design "xl" (1.5rem) is `text-2xl`. Only `text-hero` and `text-section` (2rem) were added. Radius `sm`/`md`/`lg` already match Tailwind's defaults.
  - `Button` takes a `variant` (`primary`, `secondary`, `destructive`) and renders a `next/link` when given an `href`. `Badge` takes a required `variant` (`sale`, `new`).
  - The input focus ring is `primary` at 20%, not the design's rejected `#3E7C7A`.
  - Base styles sit in `@layer base`, so utilities override them.
  - The logo icon and favicon are unchanged, so the Font Awesome link stays in `app/layout.tsx`. The logo is its only user.
  - The old `GridCard` and `ProductGrid` keep their old colours until spec 04, so the app looks mixed.
- **Follow-ups:** Remove the Font Awesome link when the logo is replaced. The checks (typecheck, lint, format, tests, build) pass, but the pages were not compared visually against the design, because no browser was available in this session. Do that comparison.

### 2026-11-26 — Design specs split into five (02 to 06)

- **Spec:** `specs/02-design-foundation`, `specs/03-header`, `specs/04-listings`, `specs/05-landing-hero-and-categories`, `specs/06-landing-info-and-footer`
- **Summary:** Split the Wontid design work into five specs and removed the single combined spec folder, which had no code behind it. Nothing is implemented yet. Supersedes the "Spec 02 written" entry below, whose folder name no longer exists.
- **Key files:** the five `specs/*/specs.md` files above.
- **Decisions / notes:** App is renamed Wontid (tab title `Wontid — Circular Fashion Marketplace`), logo icon and favicon stay. Every image uses `/image001.webp`. The 30 sample listings stay. Font Awesome stays for the logo only. Implement in order 02 to 06. Open questions: shadcn in 02, brand and badge data for the card in 04.
- **Follow-ups:** answer the two open questions, then implement spec 02.

### 2026-11-26 — Spec 02 written (design implementation)

- **Spec:** `specs/02-design-implementation`
- **Summary:** Wrote the spec for implementing the Wontid design from Claude Design. Nothing is implemented yet; this entry only records that the spec exists.
- **Key files:** `specs/02-design-implementation/specs.md`
- **Decisions / notes:** The design source is a Claude Design canvas with two artboards (`Main.dc.html` landing page, `DesignSystem.dc.html`). The spec lists six open questions (shadcn, listing data model, sample content, photos, grain overlay, nav targets) to answer before implementing.
- **Follow-ups:** Implement spec 02 after the open questions are answered.

### 2026-11-26 — Rules compliance cleanup

- **Spec:** `specs/01-rules-compliance`
- **Summary:** Moved routes and grouped components to the root project structure, centralized listing domain types, applied the TypeScript and export rules, and replaced internal anchors with `next/link` while preserving the UI and colours.
- **Key files:** `app/`, `components/`, `types/listing.ts`, `jest.config.ts`, `prettier.config.mjs`, `package.json`
- **Decisions / notes:** `Navbar` is a Server Component; only the stateful `SearchBox` uses the client boundary. Prettier, Tailwind class sorting, Jest, React Testing Library, and colocated component tests are configured.
- **Follow-ups:** none for this spec.

### 2026-05-10 — Layout components and product grid

- **Spec:** none (predates spec-driven development)
- **Summary:** Built the initial marketplace UI shell: navbar, category bar, and a product grid of listing cards. Replaced the Create Next App placeholder home page with the grid.
- **Key files:** `src/components/Navbar.tsx`, `src/components/CategoryBar.tsx`, `src/components/ProductGrid.tsx`, `src/components/GridCard.tsx`, `src/app/layout.tsx`, `src/app/page.tsx`, `next.config.ts`, `public/image001.webp`
- **Decisions / notes:** Listings are hardcoded sample data with a sample image, not fetched from a backend. `RootLayout` metadata was updated and now renders `Navbar` and `CategoryBar`.
- **Follow-ups:** Replace sample data with a real data source.

### Project start — Initial commit

- **Spec:** none (predates spec-driven development)
- **Summary:** Project scaffolded with Create Next App.
- **Key files:** project root config.
- **Decisions / notes:** This Next.js version has breaking changes. See `AGENTS.md` and `node_modules/next/dist/docs/`.
- **Follow-ups:** none.

## Known gaps / next steps

- `anon` and `authenticated` hold `truncate`, `references`, `trigger` and `maintain` on the public tables, from the project defaults. The Data API offers no way to use them, but a later migration could revoke them.
- Font Awesome is still loaded in `app/layout.tsx` only for the logo icon. Remove it when the logo is replaced.
- Sale listings show a "Sale" badge only, with no sale price or original price.
- **Vercel (the user does this themself):** add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the Vercel project's environment variables, then redeploy. They are inlined at build time, so the deployed site cannot connect until this is done. Then check `/api/health/supabase` on the deployed site.
- Supabase now has categories, profiles, listings, ordered listing images, Storage, RLS, generated types, and a database-backed featured feed. Seller profile setup and create/edit listing flows are still unbuilt.
- **Spec 14 (written), profile on sign-up:** a trigger creates each new user's profile, and the 5 existing users get one. This covers item (6) of the plan below.
- **Spec 15 (done), listing sellers; spec 16 (implemented, awaiting acceptance), profile status:** the demo sellers exist, every listing has a seller, `seller_id` is required, and a profile `status` hides listings from suspended or deleted sellers without deleting anything. Items (4) and (5) below were answered that way (no cascade, no deletes). Still open: a flow that sets the status and blocks sign-in, and legal erasure (see `docs/backlog.md`). Original plan: (1) create 3 to 5 demo sellers (Auth users through the Admin API with the `service_role` key kept off the repo and with no usable password, then their `profiles` rows); (2) assign the 30 listings to them; (3) make `listings.seller_id` `not null` and change its foreign key to `on delete cascade`, so deleting a user removes their profile, listings and images; (4) decide what a ban does (banning only sets `banned_until` on `auth.users` and hides nothing, so options are a profile flag or moving the listings out of `active`); (5) decide how Storage files are removed when an account is deleted, since the cascade only removes rows; (6) create each user's profile automatically at sign-up (database trigger) or add a profile-setup step, because the 5 existing Auth users have no profile and cannot create listings. Use a new migration and do not edit the two applied ones.
- Sold listings are removed by the cascade above. Revisit if order or offer history is added.
- Sign-in, sign-up and sign-out are implemented (spec 10, awaiting the live check). Still to do, each as its own spec: email-code confirmation and its Verify screens, "Forgot password?", route protection, and redirecting signed-in users away from `/sign-in` and `/sign-up`.
- The temporary `spec13-storage-uploader` Auth row is soft-deleted/banned and its one-time Storage policy is set to deny; hard-delete/drop both from the Supabase dashboard when cleanup confirmation is available.
- `.claude/skills/` symlinks use absolute paths from this machine. Decide whether to commit them or regenerate them with `npx skills add supabase/agent-skills`.
- `npm install` reports 35 dependency audit findings; dependency remediation is outside `01-rules-compliance`.
