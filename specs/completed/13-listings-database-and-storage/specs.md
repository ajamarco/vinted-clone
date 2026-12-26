# Spec 13: Listings database and storage

## Goal

Replace the home page's hardcoded demo listings with real Supabase data. Add a
small listing schema, public image storage, ownership policies, seed data, and a
tested server-side query while keeping the current marketplace appearance.

This is a read-focused MVP. Visitors can see active featured listings backed by
the database. The spec prepares the schema and Storage policies for a later
authenticated create-listing flow, but it does not add that form yet.

## Depends on

- Spec 08: Supabase clients, SSR integration, and session refresh.
- Spec 10: Supabase Auth and authenticated user IDs.
- Spec 12: `public.categories`, public category data, and category IDs.
- Existing listing card components from spec 04 and the landing-page work from
  specs 05 to 07.

## Approved decisions

1. Use **Supabase Storage**, not Vercel Blob, for listing images.
2. Support **multiple ordered images** per listing. The lowest `position` is the
   cover image.
3. Add a minimal `public.profiles` table for a future public seller identity.
4. Use listing states `draft`, `active`, and `sold`.
5. The MVP supports **EUR only**. Store prices as integer cents and format them
   as EUR in TypeScript.
6. Select the home-page feed with `is_featured = true`.
7. Seed all 30 existing listings and mark exactly 10 active rows as featured.
8. Upload the existing `public/image001.webp` once to
   `listing-images/seed/image001.webp` and reference it from every initial
   listing.
9. Keep category, listing-detail, and create-listing routes out of scope. Card
   links remain `href="#"` for now.

## Scope

In scope:

- A `profiles` table.
- A `listings` table with category and seller relationships.
- A `listing_images` table.
- A public Supabase Storage bucket and upload/delete policies.
- Constraints, foreign keys, indexes, and Row Level Security.
- Generated Supabase database types.
- Seed data based on all 30 existing hardcoded listings.
- One uploaded demo image reused by the seed rows.
- A server-side query for the active featured feed and cover images.
- Price formatting as EUR.
- Updating the current home-page listing components to use server data.
- Focused unit/component tests and verification against the real Supabase
  project.

Out of scope:

- Listing-detail pages.
- Category pages and real category links.
- Search and filtering.
- A profile editor or avatar.
- A create/edit listing form.
- Browser uploads, image compression, crop tools, or drag-and-drop ordering.
- Cart, favourites, offers, checkout, Stripe, or payments.
- Sale/original prices. The current `badge = "sale"` remains presentation
  metadata only.
- Full email confirmation, route protection, and password recovery.
- User-facing administration of categories or featured listings.

## Data model

Use the `public` schema, the existing Supabase project, and lower-case
snake-case identifiers.

Use SQL-standard `bigint generated always as identity` for application table
IDs. Use `uuid` only for `auth.users` identity relationships. Use `text` instead
of arbitrary `varchar(n)` limits, `timestamptz` for timestamps, and integer
cents rather than floating-point values for money.

### `public.profiles`

This table contains the minimum seller information that may be shown publicly in
a later listing-detail spec.

| Column         | Type          | Rules                                                             |
| -------------- | ------------- | ----------------------------------------------------------------- |
| `id`           | `uuid`        | Primary key; references `auth.users(id)` with `on delete cascade` |
| `display_name` | `text`        | Required; trimmed length from 2 to 50 characters                  |
| `created_at`   | `timestamptz` | Required; default `now()`                                         |
| `updated_at`   | `timestamptz` | Required; default `now()` and refreshed when the row is updated   |

Do not add an automatic profile-creation trigger in this spec. The policies are
prepared for a later profile setup flow. Initial seed listings have
`seller_id = null`, so a fake Auth user and a fake profile are not needed.

### `public.listings`

| Column        | Type          | Rules                                                                                    |
| ------------- | ------------- | ---------------------------------------------------------------------------------------- |
| `id`          | `bigint`      | Identity primary key                                                                     |
| `seller_id`   | `uuid`        | Nullable; references `profiles(id)` with `on delete set null`; required for new app rows |
| `category_id` | `bigint`      | Required; references `categories(id)` with `on delete restrict`                          |
| `title`       | `text`        | Required; trimmed length from 1 to 120                                                   |
| `description` | `text`        | Required; trimmed length from 1 to 2,000                                                 |
| `brand`       | `text`        | Nullable; trimmed length from 1 to 80 when present                                       |
| `size`        | `text`        | Nullable; trimmed length from 1 to 40 when present                                       |
| `price_cents` | `bigint`      | Required; greater than zero and no greater than 100,000,000                              |
| `condition`   | `text`        | Required; one of `New with tags`, `Like new`, `Very good`, `Good`                        |
| `status`      | `text`        | Required; one of `draft`, `active`, `sold`; default `draft`                              |
| `badge`       | `text`        | Nullable; one of `new`, `sale`                                                           |
| `is_featured` | `boolean`     | Required; default `false`                                                                |
| `created_at`  | `timestamptz` | Required; default `now()`                                                                |
| `updated_at`  | `timestamptz` | Required; default `now()` and refreshed when the row is updated                          |

`seller_id` is nullable only to support the database-owned demo seed. An
application insert made by an authenticated user must set it to `auth.uid()`.

`badge` is retained because the current design already distinguishes New and
Sale cards. Treat it as temporary display metadata. Do not add an original
price or implement sale semantics in this spec.

All timestamps must be timezone-aware. All limits above must be enforced with
database check constraints, not only in TypeScript.

### `public.listing_images`

| Column         | Type          | Rules                                                        |
| -------------- | ------------- | ------------------------------------------------------------ |
| `id`           | `bigint`      | Identity primary key                                         |
| `listing_id`   | `bigint`      | Required; references `listings(id)` with `on delete cascade` |
| `storage_path` | `text`        | Required; non-empty, trimmed                                 |
| `alt_text`     | `text`        | Nullable; up to 200 characters when present                  |
| `position`     | `integer`     | Required; `>= 0`                                             |
| `created_at`   | `timestamptz` | Required; default `now()`                                    |

Add a unique constraint on `(listing_id, position)`. The image at position `0`
is the cover image used by listing cards.

`storage_path` is an object path inside the `listing-images` bucket, not a full
public URL. Build public URLs through the Supabase client at runtime.

## Indexes

Add only indexes that support the defined MVP queries and foreign-key access:

- `listings_seller_id_idx` on `listings(seller_id)`.
- `listings_category_id_idx` on `listings(category_id)`.
- `listings_featured_feed_idx` as a partial index on
  `listings(created_at desc, id desc)` where `status = 'active'` and
  `is_featured = true`.
- `listing_images_listing_id_idx` on `listing_images(listing_id)`.

The unique `(listing_id, position)` constraint supplies its own b-tree index and
does not need a duplicate index.

## Updated timestamps

Create a small `public.set_updated_at()` trigger function and triggers for
`profiles` and `listings`. The trigger must:

- Be `language plpgsql`.
- Use `security invoker`.
- Set `new.updated_at = now()`.
- Return `new`.
- Revoke executable access from `anon` and `authenticated`; the function is
  migration infrastructure, not an application API.

Do not use a `security definer` function for this purpose.

## Storage

Create one public bucket:

- ID/name: `listing-images`
- Public reads: enabled
- Allowed MIME types: `image/jpeg`, `image/png`, and `image/webp`
- Maximum file size: 10 MiB

Use path-based ownership for future uploads:

```text
<user-id>/<listing-id>/<unique-file-name>
```

The `seed` folder is reserved for project-managed demo objects:

```text
seed/image001.webp
```

Storage requirements:

1. Public visitors can read all objects in the public bucket through the
   Storage CDN/public URL.
2. Only `authenticated` users can insert, update, and delete objects in their
   own top-level user-id folder.
3. The user's UUID must equal
   `(storage.foldername(name))[1]`.
4. `anon` users cannot upload, replace, or delete objects.
5. Application users cannot write below the `seed` folder.
6. A replacement (`upsert`) must work: grant/select/update coverage must be
   sufficient for a user to replace an object they own.

The database row and Storage object are separate records. A later
create-listing implementation must clean up an uploaded object if saving its
`listing_images` row fails. That transactional cleanup belongs to the later
spec, not this one.

## Row Level Security

Enable and force RLS on `profiles`, `listings`, and `listing_images`.

### `profiles` policies

- `SELECT`: `anon` and `authenticated` may read profiles.
- `INSERT`: `authenticated` may create a row only when `id = auth.uid()`.
- `UPDATE`: `authenticated` may update only the row whose
  `id = auth.uid()`, for `using` and `with check`.
- `DELETE`: `authenticated` may delete only the row whose `id = auth.uid()`.

### `listings` policies

- Public `SELECT`: `anon` and `authenticated` may read rows where
  `status = 'active'`.
- Owner `SELECT`: `authenticated` may read rows where
  `seller_id = auth.uid()`, including drafts and sold listings.
- `INSERT`: `authenticated` may insert only rows where
  `seller_id = auth.uid()`.
- `UPDATE`: `authenticated` may update only owned rows, with
  `seller_id = auth.uid()` in both `using` and `with check`.
- `DELETE`: `authenticated` may delete only owned rows.

The seed rows with `seller_id = null` are visible publicly while active, but no
application role can modify or delete them.

### `listing_images` policies

- Public `SELECT`: `anon` and `authenticated` may read image rows for an active
  listing.
- Owner `SELECT`: `authenticated` may read image rows for any listing they own.
- `INSERT`, `UPDATE`, and `DELETE`: allowed only when the image's listing is
  owned by `auth.uid()`. `UPDATE` must include both `using` and `with check`.

Use `exists` checks against `public.listings` instead of trusting only a client
`listing_id`.

## Grants

Grant only the privileges needed by the Supabase Data API:

- `profiles`: `select` for `anon` and `authenticated`; `insert`, `update`, and
  `delete` for `authenticated`.
- `listings`: `select` for `anon` and `authenticated`; `insert`, `update`, and
  `delete` for `authenticated`.
- `listing_images`: `select` for `anon` and `authenticated`; `insert`, `update`,
  and `delete` for `authenticated`.

RLS must remain enabled; a grant never replaces a policy.

## Migrations

The project currently has no committed Supabase migration folder because spec
12 used the MCP migration history. During implementation:

1. Inspect the live Supabase schema and migration history before changing it.
2. Choose and record one repeatable migration approach before applying the schema.
3. Add the schema changes through a migration that can be re-applied safely in
   a fresh project.
4. Do not edit the completed categories migration or spec 12.
5. Do not use the Supabase `service_role` key in committed code.
6. Run security advisors after the migration and fix every warning introduced by
   this work.

If a one-off seed upload cannot be represented by SQL, document the upload
command or approved manual step in the implementation tracker. The database
migration itself must still be repeatable and must not depend on a secret being
stored in source control.

## Seed data

Migrate all 30 entries currently defined in
`components/listings/ProductGrid.tsx`.

For every listing:

- Preserve the title, brand, condition, size, and `badge`.
- Preserve the numeric amount while changing the demo currency label from GBP
  to EUR. For example, the existing `£18.00` becomes `1_800` EUR cents and
  displays as `€18.00`. This is a content conversion for the MVP, not a live
  exchange-rate conversion.
- Set `status = 'active'`.
- Set `seller_id = null`.
- Generate a short non-empty description from the current item fields. The
  exact wording may be simple, but descriptions must not be blank.
- Add one `listing_images` row at position `0` with
  `storage_path = 'seed/image001.webp'`.
- Assign rows across the current category positions in the same nine groups
  used by the hardcoded data:

  | Existing group         | IDs   | Category position |
  | ---------------------- | ----- | ----------------- |
  | Women                  | 1-5   | 1                 |
  | Men                    | 6-10  | 2                 |
  | Designer               | 11-13 | 3                 |
  | Kids                   | 14-16 | 4                 |
  | Home                   | 17-19 | 5                 |
  | Electronics            | 20-22 | 6                 |
  | Entertainment          | 23-25 | 7                 |
  | Hobbies & Collectables | 26-28 | 8                 |
  | Sports                 | 29-30 | 9                 |

Resolve categories by their `position`, not by a mutable display name. The
current category names are placeholders and tests must not depend on them.

Mark exactly these 10 records as featured:

- ID 1 — Floral Midi Dress
- ID 4 — Ribbed Crop Top
- ID 7 — Tech Fleece Hoodie
- ID 10 — Slim Chinos — Navy
- ID 13 — Floral Midi Dress
- ID 17 — Knitted Throw Blanket
- ID 20 — WH-1000XM4 Headphones
- ID 23 — Eras Tour Vinyl LP
- ID 26 — Watercolour Set
- ID 29 — Running Shorts

Insert IDs with an explicit seed approach only if needed to preserve the
mapping. The production application must never rely on an ID being a specific
number; tests should identify seed rows by title/content where practical.

After seeding:

- There are 30 active listing rows.
- There are 30 image rows.
- Exactly 10 listings are featured.
- Every listing has at least one image row at position `0`.
- No seed listing has a seller ID.

## Image upload and URL shape

Upload the repository's `public/image001.webp` to:

```text
listing-images/seed/image001.webp
```

The upload should use the same approved image format as the source file. Verify
that its public URL returns a successful image response.

In application code:

- Store only `seed/image001.webp` in `listing_images.storage_path`.
- Build the URL with Supabase Storage's public URL helper.
- Do not concatenate bucket and project URLs by hand.
- Do not copy the project's Supabase URL or publishable key into the seed
  data.

For future user-owned images, the Storage path must begin with the user's ID.
Do not let a client provide an arbitrary object path without an ownership
policy covering it.

## TypeScript types

Generate the Supabase `Database` types after the migration and commit them in
one generated source file, such as `types/database.ts`.

Rules:

- Use the generated table row/insert/update types; do not duplicate them in a
  hand-written schema type.
- If the existing untyped Supabase client helpers must accept the generated
  `Database` type, update them consistently.
- Do not add `any`, `unknown as`, or non-null assertions to bypass generated
  types.
- Add type-only imports where required.

Update `types/listing.ts` to keep application-level concepts separate from
generated database rows:

- Keep `Condition` and `ListingBadge`.
- Add an explicit listing-card shape used by the query and grid.
- Represent the price as `priceCents`, not a preformatted string.
- Represent the cover image as a browser-ready `imageUrl`.
- Include only fields the card needs. Do not expose internal database-only
  columns to a component that does not use them.

## Featured listing query

Create `lib/listings/get-featured-listings.ts`.

`getFeaturedListings` must:

- Use the server Supabase client from `lib/supabase/server.ts`.
- Run as a Server Component data function only.
- Select active listings with `is_featured = true`.
- Select the position `0` cover image.
- Limit the result to exactly 10 items.
- Order by newest `created_at` and then `id` for deterministic results.
- Return an explicitly typed listing-card array.
- Build each image URL from the Supabase public URL helper.
- Return `[]` when Supabase is unavailable or the query fails, following the
  current `getCategories` resilience pattern.

The query must not fetch all listing image rows and then choose the cover image
in the browser. Use a relation filter or a separately bounded cover-image query
so initial page data stays small and deterministic.

If Supabase cannot guarantee the generated nested relation shape, map the
returned data with narrow type guards or focused query types. Do not use a cast
to `any` or `never`.

## Price formatting

Add a small tested formatter for EUR:

- Input: non-negative integer cents.
- Use `Intl.NumberFormat` with locale `en-IE` and `currency: 'EUR'`, or another
  stable repository-wide choice documented in code.
- Render `1_800` as `€18.00`.
- Do not multiply floating-point prices in a component.
- A source `price_cents` value must remain an integer throughout the database
  and server-to-component boundary.

## Frontend wiring

`FeaturedListings` becomes an async Server Component:

1. It calls `getFeaturedListings()`.
2. It passes the returned array to `ProductGrid`.
3. It keeps the current section, heading, and "View all" link.
4. "View all" remains `href="#"` in this spec.

`ProductGrid`:

- Removes the 30-item `LISTINGS` constant.
- Requires a `listings` prop.
- Renders the supplied database-backed list.
- Uses the stable listing ID as the React key.
- Shows a short, accessible empty state when the array is empty:
  `No featured listings are available right now.`

`GridCard`:

- Formats `priceCents` through the tested formatter.
- Keeps the current layout, badge, condition, brand, title, size, and image
  treatment.
- Uses an empty image alt in the card because the linked title identifies the
  listing, unless the card's accessible structure changes in this spec.
- Keeps `href="#"` until the listing-detail spec.
- Must accept the Supabase public URL as a valid `next/image` source. Update the
  Next image configuration only as required for the real Storage host.

The collage in `Hero` remains a decorative local-image example. It is not a
listing feed and is not changed by this spec.

## Failure behavior

- A failed category query already returns an empty category bar.
- A failed featured-listing query must return an empty list and must not throw
  from the home page.
- The listing section must render its empty-state text instead of the old
  hardcoded fallback.
- A missing cover image row is a data/query error for the card shape and must
  be excluded or handled explicitly. Do not produce an invalid `next/image`
  `src`.
- The implementation must not silently fall back to another listing's image.

Do not add a broad catch that logs secrets or Supabase error details in the
browser. Follow the existing data helper pattern for a safe empty result.

## Tests

Add tests next to the code they cover.

### Database/query tests

`get-featured-listings.test.ts`:

- Returns only the mapped data supplied by a mocked Supabase response.
- Builds Storage public URLs from `storage_path`.
- Maps `price_cents` to `priceCents` without float arithmetic.
- Returns the items in the query's deterministic order.
- Returns `[]` when Supabase returns an error.
- Returns `[]` when creating/querying the client throws.
- Does not return a listing with a missing cover image.

### Formatter test

- Formats representative EUR cent values.
- Handles zero if the formatter accepts it, even though database prices must
  be positive.
- Rejects or avoids silently accepting fractional cents.

### Component tests

`FeaturedListings.test.tsx`:

- Awaits the async component with `getFeaturedListings` mocked.
- Renders heading and the supplied listings.
- Renders the empty state for an empty result.

`ProductGrid.test.tsx`:

- Renders the passed listings.
- Does not refer to hardcoded demo data.
- Renders no stale 30-item fallback when passed an empty array.

`GridCard.test.tsx`:

- Displays formatted EUR prices.
- Continues to render badges, condition, title, brand, size, and image.

Do not test SQL strings, arbitrary constants, or library behavior.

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

1. `list_tables` shows `profiles`, `listings`, and `listing_images`.
2. All three tables have RLS enabled.
3. The `listing-images` bucket exists and is public.
4. The seeded image is retrievable from its public URL.
5. SQL counts confirm 30 active listings, exactly 10 featured listings, 30
   image rows, and one image at position `0` for every listing.
6. The seeded listing content and EUR display values are correct.
7. The Supabase security advisor reports no new issue caused by this spec.
8. The production build reads the featured rows from Supabase.
9. The home page shows 10 cards on desktop and mobile with valid images and no
   horizontal overflow.

Test the RLS model with real requests:

- Anonymous access can read active listings but cannot insert or update.
- Anonymous access cannot see draft listings.
- An authenticated owner can see and update only their own draft.
- An authenticated user cannot modify another seller's listing or image row.
- An authenticated user cannot upload into another user's Storage folder or
  into `seed`.

Delete any temporary Auth users or rows created for verification if the user
approves the cleanup.

## Success criteria

The spec is complete and implementable when all open behavior is explicit. The
implementation is accepted only when:

1. The home page no longer contains hardcoded listing data.
2. The home page displays 10 featured, active listings from Supabase.
3. Listing fields come from `public.listings`.
4. Cover-image records come from `public.listing_images` and resolve from the
   public Supabase Storage bucket.
5. All three tables have RLS and the policies follow the access model above.
6. Storage upload/update/delete access is owner-scoped.
7. Prices remain integer cents in storage and are formatted as EUR in the UI.
8. All 30 original demo listings exist in the database with valid category
   relationships and one cover image each.
9. Empty/error behavior does not crash the home page.
10. Generated database types are committed and no unsafe type bypass is added.
11. Typecheck, lint, formatting, tests, build, advisor checks, and real-data
    verification pass.
12. `docs/project-progress.md` records the implementation and any decisions or
    follow-ups.
13. Only after user acceptance, the folder moves to
    `specs/completed/13-listings-database-and-storage`.

## Follow-up specs

- Listing detail and category browsing.
- Search and filtering.
- Password recovery and authenticated route boundaries.
- Seller profile setup.
- Create/edit listing form with browser uploads and image ordering.
- Sale/original prices, favourites, offers, and checkout.
