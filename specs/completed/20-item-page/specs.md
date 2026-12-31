# Spec 20: Item page

## Goal

Clicking an item on the home page opens that item's own page, at a readable
address like Vinted's: `/items/9f3a7c21b84e-leather-crossbody-bag`.

The full item page (photos, price, description, seller) comes later. For now it
is a placeholder that names the item.

## Scope

In scope:

- A new public page at `/items/[item]`.
- Linking every item card on the home page to its page.
- A public code for each listing, used in its address (a database change).
- Reading one listing from the database.

Out of scope:

- Any other item content (photos, price, description, seller, buying).
- Any other database change.
- Rate limiting.
- A custom "not found" or error page.
- The hero's collage cards, "View all" and the category links.

## The address

The address is `/items/{code}-{slug}`, for example
`/items/9f3a7c21b84e-floral-midi-dress`. The codes in this spec are made up.

- **The code finds the item.** It is the listing's `public_id`: 12 random
  characters, `0-9` and `a-f`. The internal `id` never appears in an address, so
  nobody can walk through items by counting.
- **The slug is only for reading.** It is made from the title when needed and is
  not stored. Two items may share a title (today listings 1 and 13 are both
  "Floral Midi Dress"), and their codes keep the addresses apart.

This does not stop a crawler that follows the links on our pages: public items
are meant to be found.

## The public code

One new migration:

- Adds `listings.public_id`: `text`, `not null`, unique, and exactly 12
  characters from `0-9a-f` (check constraint).
- Its default is the first 12 characters of `gen_random_uuid()` with the hyphens
  removed, so the database fills it in. The 30 existing listings each get their
  own code. No new dependency.
- Sellers cannot choose or change a code, so links do not break. `authenticated`
  loses table-wide `insert` and `update` on `listings` and gets both for every
  column except `public_id`. Reading it stays allowed.

There is no retry if a new code repeats an existing one: the database refuses
the row, and even odds of that happening once need about 20 million listings.

The migration is applied to the Supabase project, `types/database.ts` is updated,
and `docs/nextjs-stack-rules.md` notes that a new `listings` column must be
granted before users can write it.

### Making the slug

From the title: lower case, accents removed (`é` becomes `e`), apostrophes
removed, every other run of characters that are not `a-z` or `0-9` replaced by
one hyphen, and no hyphen at the start or end.

| Title                  | Slug                       |
| ---------------------- | -------------------------- |
| `Linen Blazer — Cream` | `linen-blazer-cream`       |
| `AirPods (3rd Gen)`    | `airpods-3rd-gen`          |
| `Beginner's Kit`       | `beginners-kit`            |
| `!!!`                  | empty: use `/items/{code}` |

### Other addresses for the same item

The page takes the code from the start of the last part of the address: 12
characters from `0-9a-f`, followed by a hyphen or nothing. If the rest is not the
item's current slug, it redirects permanently to the correct address. So
`/items/9f3a7c21b84e` and `/items/9f3a7c21b84e-old-title` both end on
`/items/9f3a7c21b84e-floral-midi-dress`, and old links keep working if a title
is changed.

## The page

- `app/items/[item]/page.tsx` is a Server Component. It renders a new component,
  `components/listings/ItemDetails.tsx`, inside a `<main>` element.
- The component shows one heading: "Item page for item {title}".
- The browser tab title is "{title} — Wontid".
- Anyone can open the page, signed in or not.

## Which items have a page

Only an `active` listing from an `active` seller, the same rule as the home
page. The query filters on both itself, so a seller does not get a page for
their own draft or sold listing.

The "not found" page (Next.js's default 404) shows when:

- no listing has that code, or it is not public by the rule above;
- the address does not start with a valid code (for example `/items/1`,
  `/items/abc`, or one with 13 characters or capital letters).

An address without a valid code is rejected before any database read.

If the database read **fails**, the page shows Next.js's error page, not "not
found": the item may well exist.

## Links

Each item card on the home page links to its item's address. The card looks the
same as today.

## Code

- `lib/listings/item-path.ts`: builds the address from a code and title, and
  reads the code from an address. The one place that knows the format.
- `lib/listings/get-listing.ts`: reads one public listing by its code. It returns
  nothing when there is no such listing and throws when the read fails. The page
  and its tab title share one read per request (React `cache`).
- `getFeaturedListings` also returns each listing's code (`publicId` in
  `Listing`).

## Tests

- The slug examples above, and reading the code from valid and invalid
  addresses.
- `getListing`: found, not found, failed read, and the active-only filters.
- The page shows the heading for a public item.
- It redirects when the slug is missing or wrong, and shows "not found" for an
  unknown item and an invalid address.
- A home page card links to its item's address.
- The database: the 30 listings have different codes, and a signed-in seller
  cannot set or change one (checked in a rolled-back transaction).

## Done when

- Clicking any item on the home page opens its page, showing its title.
- An address with only the code redirects to the one with the slug.
- `/items/1` and `/items/abc` show "not found", and so does a valid code that no
  listing has.
- The database still rebuilds (`docs/database-rebuild-test.md`).
- Typecheck, lint, format check, tests and build pass.
