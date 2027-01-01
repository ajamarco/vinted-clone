# Spec 30: Item page on phones

## Goal

Below 768px, the item page matches the mobile design: a back link, photos the
visitor swipes through, and a tighter summary. From 768px up, nothing changes.

Design: `ProductMobile.dc.html` ("Product page · mobile") in the Wontid design
canvas, <https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>.

## Scope

In scope, below 768px only:

- A back link in place of the breadcrumbs.
- Swipeable photos with dots in place of the thumbnails.
- The "New" or "Sale" badge beside the brand.
- The design's smaller seller panel, headings and spacing.

Out of scope:

- The save button, the bar with "Buy now" and "Make an offer", and the postage
  and returns box (in `docs/backlog.md`).
- The header, category bar and footer, which already have a mobile layout.
- The cards in "More from", which already have one. "View all" stays, although
  the mobile design leaves it out.
- Using real categories.
- Any database change.

## Back link

Replaces the trail from spec 28, which showed on all widths.

- A left arrow and the word "Subcategory", going to `#`. It is the same
  placeholder as the last category in the trail, until categories are decided.
- At least 44px high.

## Photos

With two or more photos:

- All the photos sit in one row, in position order, that scrolls sideways and
  snaps to each photo.
- Each photo takes 86% of the width, in the same 4:5 frame, so the next one
  shows at the edge. There is an 8px gap, and the first lines up with the page's
  24px side padding.
- One dot per photo below the row. The dot for the photo in view is filled in
  the primary colour, the others in the border colour. The dots are decoration
  and are not read out.
- The row can be reached and scrolled with a keyboard.
- Each photo has the same alt text as on desktop.

With one photo, it fills the width with no dots. With none, the "No photo" frame
stays.

On desktop, the large photo and thumbnails stay as they are.

## Summary

- The badge is no longer on the photo. It sits before the brand, on the same
  line.
- Title and price are 28px.
- 16px between the summary's blocks and before the seller panel.

## The rest of the page

- Seller panel: 16px padding, a 44px avatar, and the link reads "Profile".
- "Description" and "Item details" headings are 22px. The details text is 15px.
- 32px between the sections, with no line above "Description".
- No sideways scroll on the page itself; only the photo row scrolls.

## Tests

- The back link has its text and address.
- `ItemGallery`: every photo is in the swipe row with its alt text, there is one
  dot per photo, and one photo has no dots. The desktop cases still pass.
- The badge and the "Profile" link are there for phones.

## Done when

- At 390px the page matches the design, apart from the items out of scope.
- Swiping moves between photos and the dots follow.
- At 1280px the page looks as it did before.
- Typecheck, lint, format check, tests and build pass.
