# Spec 26: Item description and details

## Goal

The item page shows the seller's description and a short table of the item's
details, below the photo and summary.

Design: `Product.dc.html` ("Product page", desktop) in the Wontid design canvas,
<https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>.

## Scope

In scope:

- `ItemDescription` and `ItemSpecs` components in `components/listings/item/`.
- `getListing` returning the description.

Out of scope:

- Colour, material and measurements, which the design lists but we do not store.
- The buttons, postage and returns, breadcrumbs and "More from" the seller.
- The mobile design. Narrow screens only need to stack without sideways scroll.
- Any database change.

## Layout

A new section below the photo and summary, in the same 1200px container. It has
the design's top border, 48px of space above and below, and two equal columns
with a 48px gap:

1. "Description" on the left.
2. "Item details" on the right.

When they do not fit side by side (each needs 380px), the details go below the
description.

Both headings are `h2`, in the heading font, sized as in the design.

## Description

The listing's description as stored. Line breaks the seller typed are kept, and
long words wrap. The text is at most 60 characters wide, as in the design. If it
is empty, it says "No description".

## Item details

A description list (`dl`) in the design's table style: a muted label, a semibold
value and a line between rows.

| Label     | Value                                        |
| --------- | -------------------------------------------- |
| Brand     | The brand, or "Unbranded"                    |
| Size      | As stored. No row when there is no size      |
| Condition | As stored, for example `Good` or `Very good` |

The condition has no added "condition" here, because the label already says it.

## Data

`getListing` also returns `description`. The rules for who can see an item, the
redirects and the errors stay as they are.

## Tests

- `getListing`: returns the description.
- `ItemDescription`: the heading, the text and "No description".
- `ItemSpecs`: the three rows, "Unbranded", and no size row without a size.
- The page test shows the description.

## Done when

- An item opened from the home page shows its description and details below the
  photo.
- A narrow screen has no sideways scroll.
- Typecheck, lint, format check, tests and build pass.
