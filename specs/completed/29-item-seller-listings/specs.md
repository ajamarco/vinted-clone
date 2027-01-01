# Spec 29: More from the seller

## Goal

The item page ends with a "More from {seller name}" section showing other items
from the same seller, so a visitor can keep browsing.

Design: `Product.dc.html` ("Product page", desktop) in the Wontid design canvas,
<https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>.

## Scope

In scope:

- The "More from" section on the item page, with a "View all" link.

Out of scope:

- A seller profile page, or any page listing all of a seller's items.
- The rest of the mobile design.
- Action buttons, postage and returns (in `docs/backlog.md`).
- Any database change.

## Which listings

- Up to 4 listings from the same seller, newest first, as the home page orders
  them.
- Never the item being viewed.
- The same visibility rules as the home page: `active` listings from an `active`
  seller, with a main photo (`position` 0). Whether a listing is featured makes
  no difference.

## Data

- `getListing` also returns the seller's id. It is not shown or put in any
  address.
- A new `lib/listings/get-seller-listings.ts` takes the seller's id and the
  current item's code, and returns `Listing[]`.
- Turning a database row into a `Listing` is shared with
  `getFeaturedListings`, not copied.
- A failed read returns an empty list, so the rest of the page still shows.

## Component

`components/listings/item/SellerListings.tsx`, a Server Component that takes the
seller's name and the listings.

- The cards are the ones on the home page (`ProductGrid` and `GridCard`),
  unchanged, so they look and behave the same in both places.
- With no listings, the whole section is left out, heading and all.

## Layout

As in the design:

- Last on the page, below "Description" and "Item details", in the same 1200px
  container, with a line above it, 48px of space above and 64px below.
- The heading "More from {seller name}" is an `h2` in the heading font, with
  "View all" on the same line at the right. They wrap when they do not fit, and a
  long name causes no sideways scroll.
- "View all" goes to `#` until there is a seller profile page, as "View profile"
  does.
- Four cards in a row on desktop and two on narrow screens.

## Tests

- `getSellerListings`: filters by seller, leaves out the current item, limits to
  4, and returns an empty list on an error.
- `getListing` and `getFeaturedListings`: updated for the change, with the
  existing cases still passing.
- `SellerListings`: heading with the seller's name, the cards, the "View all"
  link, and nothing when there are no listings.
- The page test checks that the section is there.

## Done when

- A listing opened from the home page shows up to four other items from its
  seller, and each card opens that item.
- A narrow screen has no sideways scroll.
- Typecheck, lint, format check, tests and build pass.
