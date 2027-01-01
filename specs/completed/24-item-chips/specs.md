# Spec 24: Size, condition and tag chips on the item page

## Goal

The item page shows the listing's size, condition and tags as a row of chips
under the price.

Design: `Product.dc.html` ("Product page", desktop) in the Wontid design canvas,
<https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>.

## Scope

In scope:

- The chip row in `ItemSummary`.
- `getListing` returning the size, condition and tags.

Out of scope:

- The design's crossed-out original price and its postage and buyer protection
  line. There is no data for the original price or the postage.
- Clicking a chip, or searching or filtering by one.
- Adding or editing tags.
- The mobile design. Narrow screens only need to wrap without sideways scroll.
- The home page cards.
- Any database change.

## The chips

One row below the price, in this order:

1. **Size**, if the listing has one: the value as stored, for example `UK 12`,
   `One Size` or `24 colours`. The word "Size" is not added.
2. **Condition**, always:

   | Stored          | Chip                  |
   | --------------- | --------------------- |
   | `New with tags` | `New with tags`       |
   | `Like new`      | `Like new condition`  |
   | `Very good`     | `Very good condition` |
   | `Good`          | `Good condition`      |

3. **Tags**, one chip each, as typed and in their stored order.

A tag that repeats what another chip says (such as `brand new` next to
`New with tags`) is still shown.

Each chip is the existing `Tag` component, which already matches the design's
chip. The row wraps, with an 8px gap.

## Accessibility

The chips are a list labelled "About this item", one list item per chip.

## Data

`getListing` also returns `size` (or `null`), `condition` and `tags` (an empty
list when there are none). The rules for who can see an item, the redirects and
the errors stay as they are.

## Tests

- `getListing`: returns the size, condition and tags, including no size and no
  tags.
- `ItemSummary`: the chips and their order, each condition label, and no size
  chip when there is no size.
- The page test is updated if it needs the new fields.

## Done when

- Vintage OneStep Camera, which has 5 tags, shows its size, condition and tags
  under the price.
- A narrow screen has no sideways scroll.
- Typecheck, lint, format check, tests and build pass.
