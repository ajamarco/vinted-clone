# Spec 25: Seller panel on the item page

## Goal

The item page says who is selling the item, in a panel below the chips.

Design: `Product.dc.html` ("Product page", desktop) in the Wontid design canvas,
<https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>.

## Scope

In scope:

- A `SellerPanel` component in `components/listings/item/`.
- `getListing` returning the seller's name.

Out of scope:

- Reviews, ratings and stars.
- A seller profile page.
- The buttons above the panel ("Buy now", save, "Make an offer") and the perks
  below it.
- "More from" the seller.
- The mobile design. Narrow screens only need to fit without sideways scroll.
- Any database change.

## The panel

It sits in the right column, below the chips, with the column's 24px gap. It is
as wide as the column.

It has the design's panel style (surface background, border, large corner
radius, 16px by 24px padding) and three parts in one row, 16px apart:

1. **Avatar:** a 48px circle in the border colour with the design's person icon.
   It is decoration only.
2. **Seller:** the seller's display name in semibold, and under it
   "No reviews yet" in small muted text. No stars.
3. **"View profile":** a semibold underlined link at the right. It goes to `#`
   until there is a profile page, like the category links.

A long name wraps and does not push the link out of the panel.

## Data

`getListing` also returns `sellerName`, the seller's `profiles.display_name`.
Visitors can already read it. The rules for who can see an item, the redirects
and the errors stay as they are.

## Tests

- `getListing`: returns the seller's name.
- `SellerPanel`: the name, "No reviews yet" and the "View profile" link.
- The page test shows the seller's name.

## Done when

- An item opened from the home page shows its seller's name, "No reviews yet"
  and "View profile" below the chips.
- A narrow screen has no sideways scroll.
- Typecheck, lint, format check, tests and build pass.
