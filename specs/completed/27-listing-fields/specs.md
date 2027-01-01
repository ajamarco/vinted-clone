# Spec 27: Material, parcel size, and mandatory brand and size

## Goal

Every listing has a brand, a size and a parcel size. A seller can also say what
the item is made from. The "Item details" table on the item page shows the
category and the material as well.

## Scope

In scope:

- `listings.brand` and `listings.size` become mandatory.
- A new optional `listings.material` column.
- A new `parcel_sizes` table, and a mandatory parcel size on every listing.
- Example materials and parcel sizes for the sample listings.
- Category and Material rows in "Item details".

Out of scope:

- The form for adding or editing a listing.
- Showing the parcel size on any page.
- Postage prices and weight limits.
- A list of brands to choose from (see `docs/backlog.md`).
- Colour and measurements.
- Material anywhere else: the chips, the home page cards, search or filters.
- Different fields for different categories.

## Database

New migration(s), applied to the Supabase project, each file with the same SQL
and version as what is applied. `types/database.ts` is updated.

### Brand, size and material

- `brand` and `size` become `not null`. Their length and trimming checks stay.
  All current listings already have both, so no data changes for this.
- An item without a brand or a size is listed with words such as `Unbranded` or
  `One Size`. The database does not treat these differently from other values.
- Adds `listings.material`: `text`, may be `null`. When set, it has 1 to 50
  characters and no space at the start or end.

### Parcel sizes

A new table, `parcel_sizes`, so the choices can be changed without changing the
structure: `id`, `name` (unique), `hint`, `position` (unique, the order to offer
them in) and `created_at`.

| position | name        | hint                                  |
| -------- | ----------- | ------------------------------------- |
| 1        | Small       | Fits a T-shirt or a paperback book    |
| 2        | Medium      | Fits a pair of shoes or a hoodie      |
| 3        | Large       | Fits a winter coat or a duvet cover   |
| 4        | Extra large | Fits bulky items, such as a large rug |

The hints are drafts for the team to change.

- Row security is on. Visitors and signed-in users can only read it, as with
  `categories`.
- `listings.parcel_size_id` refers to it and is `not null`, with an index. A
  parcel size that a listing uses cannot be deleted.

### Who can write

`authenticated` gets `insert` and `update` on `material` and `parcel_size_id`.
Row security already limits this to the seller's own listings. Reading
`listings` follows the other columns.

### Example values

Each listing is matched by `id` and title, and only changed while the value is
empty. A `-` means no material. Any listing not in the table gets `Medium`.

| id  | Title                              | Material     | Parcel size |
| --- | ---------------------------------- | ------------ | ----------- |
| 1   | Floral Midi Dress                  | Viscose      | Small       |
| 2   | Linen Blazer — Cream               | Linen        | Medium      |
| 3   | Curve Wide-Leg Jeans               | Denim        | Medium      |
| 4   | Ribbed Crop Top                    | Cotton       | Small       |
| 5   | Silk Blouse                        | Silk         | Small       |
| 6   | 501 Jeans — Stonewash              | Denim        | Medium      |
| 7   | Tech Fleece Hoodie                 | Cotton blend | Medium      |
| 8   | Oxford Shirt                       | Cotton       | Small       |
| 9   | Track Jacket                       | Polyester    | Medium      |
| 10  | Slim Chinos — Navy                 | Cotton       | Medium      |
| 11  | Classic Check Scarf                | Wool         | Small       |
| 12  | Leather Crossbody Bag              | Leather      | Medium      |
| 13  | Floral Midi Dress                  | Polyester    | Small       |
| 14  | Girls Party Dress                  | Polyester    | Small       |
| 15  | Kids Trainers — White              | Leather      | Medium      |
| 16  | Boys Puffer Jacket                 | Nylon        | Large       |
| 17  | Knitted Throw Blanket              | Wool         | Large       |
| 18  | Ceramic Vase Set                   | Ceramic      | Large       |
| 19  | Linen Duvet Cover                  | Linen        | Large       |
| 20  | WH-1000XM4 Headphones              | -            | Medium      |
| 21  | AirPods (3rd Gen)                  | -            | Small       |
| 22  | Kindle Paperwhite 11th Gen         | -            | Small       |
| 23  | Eras Tour Vinyl LP                 | -            | Medium      |
| 24  | PlayStation 5 DualSense Controller | -            | Small       |
| 25  | Architecture Skyline Set           | -            | Medium      |
| 26  | Watercolour Set                    | -            | Small       |
| 27  | Vintage OneStep Camera             | -            | Medium      |
| 28  | Beginner's Knitting Starter Kit    | -            | Medium      |
| 29  | Running Shorts                     | Polyester    | Small       |
| 30  | TPE Yoga Mat                       | TPE          | Large       |

## Item details table

The rows, in this order:

| Label     | Value                                     |
| --------- | ----------------------------------------- |
| Category  | The category's name, as text (not a link) |
| Brand     | As stored                                 |
| Size      | As stored                                 |
| Condition | As stored                                 |
| Material  | As stored. No row when there is none      |

## Code

- `getListing` also returns the material and the category's name.
- Brand and size are no longer optional in the code, so the "Unbranded" fallback
  and the handling of a missing size are removed, on the item page and on the
  home page cards. The pages look the same for the current listings.

## Tests

- `getListing`: returns the material (including none) and the category's name.
- `ItemSpecs`: the rows and their order, and no Material row without a material.
- Tests for a missing brand or size are removed, and the others still pass.
- Database, each write in a rolled-back transaction, as a signed-in seller on
  their own listing:
  - Refused: no brand, no size, no parcel size, a parcel size that does not
    exist, an empty material, a 51-character material, a material with a space at
    either end, and any change to `parcel_sizes`.
  - Accepted: no material, a 50-character material and each of the four parcel
    sizes.

## Done when

- Linen Blazer shows Category, Brand, Size, Condition and Material.
- Vintage OneStep Camera shows no Material row.
- All 30 sample listings have the parcel sizes in the table above.
- The database checks pass, the security advisor shows no new warning, and the
  database still rebuilds (`docs/database-rebuild-test.md`).
- Typecheck, lint, format check, tests and build pass.
