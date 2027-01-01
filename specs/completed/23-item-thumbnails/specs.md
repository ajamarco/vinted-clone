# Spec 23: Item photo thumbnails and a limit of 5 photos

## Goal

An item page with more than one photo shows thumbnails under the main photo.
Choosing a thumbnail shows that photo in the large frame. A listing can have at
most 5 photos.

Design: `Product.dc.html` ("Product page", desktop) in the Wontid design canvas,
<https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>.

## Scope

In scope:

- Thumbnails on the item page, and choosing between photos.
- A database limit of 5 photos per listing.

Out of scope:

- Uploading, removing or reordering photos from the app.
- Arrows, swiping, zoom or a full-screen view.
- A limit on the files in the Storage bucket. The limit is on the
  `listing_images` rows only.
- The mobile design. Narrow screens only need to fit without sideways scroll.
- The home page cards, which keep showing the photo at `position` 0.

## The limit

A new migration replaces `listing_images_position_check` so that `position` is
from 0 to 4. The existing `listing_images_listing_position_unique` already allows
each position once per listing, so together they allow at most 5 photos.

- Gaps in the positions are allowed.
- All current rows already fit, so no data changes.
- Swapping two photos on a full listing would need the unique constraint to be
  deferrable. Nothing reorders photos yet, so that waits for the spec that does.

## Data

`getListing` returns all of the listing's photos, ordered by `position`, as
`photos` (replacing `photo`). The first one is the main photo. A listing with no
photo has an empty list and still has a page.

## Gallery

`ItemGallery` becomes a Client Component, because it remembers which photo is
chosen. It starts on the main photo, also when moving from one listing to
another.

The large frame is as in spec 22, and shows the chosen photo. The badge stays on
it for every photo.

With two or more photos, a row of thumbnails sits below the frame:

- One thumbnail for each photo that is not in the large frame, so at most four.
  At first these are the photos after the main one, in `position` order.
- Four equal columns with a 12px gap, spread across the width of the frame. Each
  is 4:5 with the design's border and medium corner radius, and the photo fills
  it (`object-cover`).
- With fewer than five photos, the thumbnails keep that size and start from the
  left.
- Choosing a thumbnail swaps it with the large photo: its photo moves to the
  frame, and the photo from the frame takes its place in the row. This keeps
  every photo, including the main one, one click away.
- No thumbnail is marked as chosen, because the chosen photo is not in the row.
  The design's selection ring is therefore not used.

With one photo or none, there is no row, and the page looks as it does now.

## Accessibility

- Each thumbnail is a `button` named "Show photo 2 of 5", where the number is the
  photo's place in `position` order. The image inside has empty alt text.
- After a swap, keyboard focus stays on the same place in the row.
- The row is a group labelled "Choose a photo".
- The thumbnails work with the keyboard and show the usual focus outline.
- The large photo's alt text is the image's `alt_text`. Without one, it is the
  listing title, followed by ", photo 2 of 5" when there are several photos.

## Changes

- One new migration with the new check. It is applied to the Supabase project,
  and the file has the same SQL and version as what is applied.
- `getListing`, the item page, `ItemGallery` and their tests.

## Tests

- `getListing`: returns the photos in order, and an empty list when there are
  none.
- `ItemGallery`: no thumbnails with one photo; four with five photos; choosing
  one swaps it with the large photo, and the main photo can be brought back; the
  badge stays.
- Database, each write in a rolled-back transaction: `position` 5 and -1 are
  refused, a repeated position is refused, and 0 to 4 are accepted.

## Done when

- Running Shorts (`/items/425408dbe241-running-shorts`), which has 5 photos,
  shows the main photo and 4 thumbnails, and each thumbnail can be brought into
  the large frame.
- A listing with one photo shows no thumbnails.
- A narrow screen has no sideways scroll.
- The database checks pass, the security advisor shows no new warning, and the
  database still rebuilds (`docs/database-rebuild-test.md`).
- Typecheck, lint, format check, tests and build pass.
