# Spec 22: Item photo, brand, title and price

## Goal

The item page at `/items/{code}-{slug}` shows its first real section: the
listing's main photo on the left, and its brand, title and price on the right.
This replaces the placeholder text.

Design: `Product.dc.html` ("Product page", desktop) in the Wontid design canvas,
<https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>.

## Scope

In scope:

- The main photo, with its "New" or "Sale" badge.
- Brand, title and price.
- The two-column desktop layout that later sections build on.

Out of scope:

- Thumbnails, choosing between photos and the limit of 5 photos (next spec).
- Breadcrumbs, size, condition and tag chips, action buttons, seller panel,
  perks, description, item details and "More from" the seller.
- The mobile design. Narrow screens only need to stack without sideways scroll.
- Any database change.

## Page split

The page file reads the listing and arranges components from
`components/listings/item/`. Only the first two are built now.

| Component         | Shows                              |
| ----------------- | ---------------------------------- |
| `ItemGallery`     | Photos (main photo only for now)   |
| `ItemSummary`     | Brand, title, price (chips later)  |
| `ItemBreadcrumbs` | Home / category / title            |
| `ItemActions`     | Buy, save, make an offer           |
| `SellerPanel`     | The seller                         |
| `ItemPerks`       | Postage, buyer protection, returns |
| `ItemDescription` | Description                        |
| `ItemSpecs`       | Brand, size, condition             |
| `SellerListings`  | Other listings from the seller     |

`components/listings/ItemDetails.tsx` is removed.

## Data

`getListing` also returns the brand, the price in cents, the badge (if any) and
the main photo.

- The main photo is the listing's image with the lowest `position`. Its address
  is the public URL in the `listing-images` bucket.
- A listing with no image still has a page. It is not "not found".
- The rules for who can see an item, the redirects and the errors stay as they
  are.

## Layout

The section sits in the site's usual container (1200px). Two columns, as in the
design: the photo (grows from 460px) and the summary (grows from 380px), with a
48px gap, aligned at the top. When they do not fit side by side, the summary goes
below the photo.

### Photo

- A 4:5 frame with the design's border, large corner radius and card shadow. The
  photo fills it (`object-cover`).
- Loaded with `next/image`, eagerly, because it is the largest thing on screen.
- Alt text: the image's `alt_text`, or the listing title if it has none.
- The badge sits in the top left corner, with the same labels as the home page
  cards. A listing without a badge shows none.
- With no image, the frame shows the text "No photo".

### Summary

In this order:

- Brand: small, muted, uppercase. "Unbranded" when there is none, as on the
  cards.
- Title: the page's `h1`, in the heading font, sized as in the design.
- Price: large, in the heading font, formatted with `formatGbpPrice`.

## Tests

- `getListing`: returns the new fields, picks the lowest-position image, and
  handles no image and no badge. The existing cases still pass.
- `ItemGallery`: photo and alt text, the title as fallback, badge and no badge,
  no image.
- `ItemSummary`: heading, price, brand and "Unbranded".
- The page test is updated for the new content.

## Done when

- A listing opened from the home page matches the design's photo, brand, title
  and price on a desktop screen.
- A narrow screen has no sideways scroll.
- Typecheck, lint, format check, tests and build pass.
