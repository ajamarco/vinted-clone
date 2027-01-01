# Spec 31: Item page buttons, postage and returns

## Goal

The item page gets its last missing parts: "Buy now", "Make an offer", a save
button, and what the buyer should know about postage, protection and returns.

Design: `Product.dc.html` and `ProductMobile.dc.html` in the Wontid design
canvas, <https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>.

## Scope

In scope:

- The three buttons, on desktop and on phones.
- The postage line under the price and the box of three points.

Out of scope:

- What the buttons do: buying, offers and saving. They are visual only, like the
  sign-in screens in spec 09.
- Postage prices, and using the listing's parcel size.
- The design's crossed-out original price. No such price is stored.
- Any database change.

## Wording

The design leaves the amounts and the returns policy blank. These are **example
texts** for the team to agree, and a later spec changes them. None of them
states a price.

| Where                   | Text                                                  |
| ----------------------- | ----------------------------------------------------- |
| Under the price         | "+ postage · Buyer protection included"               |
| First point             | "Tracked postage, priced at checkout"                 |
| Second point            | "Buyer protection on every order"                     |
| Third point             | "Returns accepted within 14 days if not as described" |
| Phone bar, by the price | "+ postage"                                           |

## Buttons

- "Buy now" (primary), "Make an offer" (secondary) and a heart button named
  "Save this item".
- They are buttons that do nothing when pressed. The heart does not fill,
  because nothing would be kept.
- All are at least 44px high.

## Desktop (768px and up)

In the right column, as in the design:

- The postage line sits just under the price, small and muted.
- Between the chips and the seller panel: "Buy now" filling the row with the
  heart beside it, then "Make an offer" at full width.
- Below the seller panel: a box with the three points, each with its icon and a
  line between them.

## Phones (below 768px)

- The postage line and the box are as on desktop, the box below the seller panel.
- The buttons are not in the column. The heart is a round button over the photos,
  at the top right, and stays there while they are swiped.
- "Buy now" and "Make an offer" sit side by side in a bar that stays at the
  bottom of the screen, under the price and "+ postage". The bar stops above the
  footer and never hides the end of the page.

## Components

In `components/listings/item/`, as spec 22 planned:

- `ItemActions`: the desktop buttons.
- `ItemBuyBar`: the phone bar, which takes the price.
- `ItemPerks`: the box.

The save button is shared by both layouts.

## Tests

- `ItemActions` and `ItemBuyBar`: the buttons by name, and the bar's price.
- `ItemPerks`: the three points.
- `ItemSummary`: the postage line.
- The page test checks that the new parts are there.

## Done when

- At 1280px and 390px the page matches the design, apart from the items out of
  scope.
- The phone bar covers no content when scrolled to the end, and there is no
  sideways scroll.
- Typecheck, lint, format check, tests and build pass.
