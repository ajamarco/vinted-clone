# Spec 28: Item page breadcrumbs

## Goal

The item page at `/items/{code}-{slug}` shows a breadcrumb trail above the photo
and summary, so a visitor can see where the item sits and get back to the home
page.

Design: `Product.dc.html` ("Product page", desktop) in the Wontid design canvas,
<https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>.

The category structure is not decided yet, so the category part of the trail is
hard-coded placeholder text for now.

## Scope

In scope:

- The breadcrumb trail on the item page.

Out of scope:

- Deciding how categories and subcategories are structured.
- Category pages.
- Using the listing's stored category in the trail.
- The mobile design's "back to category" link. Narrow screens show the same
  trail.
- Any database change.

## The trail

Four parts, the same for every listing apart from the title:

| Part        | Text                  | Link |
| ----------- | --------------------- | ---- |
| Home        | "Home"                | `/`  |
| Category    | "Category" (fixed)    | `#`  |
| Subcategory | "Subcategory" (fixed) | `#`  |
| Item        | The listing's title   | None |

## Component

`components/listings/item/ItemBreadcrumbs.tsx`, a Server Component that takes the
title.

- A `nav` labelled "Breadcrumb" holding an ordered list.
- The last part has `aria-current="page"`.
- The "/" between parts is decoration and is not read out.

## Layout

As in the design:

- In the same 1200px container as the rest of the page, above the two columns,
  with 24px above and 16px below. The space above the columns is not doubled.
- Small muted text. The links are muted and underlined, the title is in the main
  text colour and semibold, and the "/" is in the border colour.
- The parts wrap onto more lines when they do not fit. A long title causes no
  sideways scroll.

## Tests

- `ItemBreadcrumbs`: the four parts in order, the Home link goes to `/`, and the
  title is marked as the current page and is not a link.
- The page test checks that the trail is there.

## Done when

- A listing opened from the home page shows the trail above the photo, as in the
  design.
- A narrow screen has no sideways scroll.
- Typecheck, lint, format check, tests and build pass.
