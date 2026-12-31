# Spec 21: Listing tags

## Goal

A listing can have up to 5 tags, written freely by the seller, such as "Nike",
"cotton" or "100% cashmere". This spec prepares the database only. The form for
adding a listing comes later.

It also stops sellers from featuring their own listings or giving them a badge.

## Scope

In scope:

- A `tags` column on `listings`, with its rules.
- Tags for the 30 sample listings.
- Removing sellers' permission to write `is_featured` and `badge`.

Out of scope:

- Showing, adding or editing tags on any page.
- Searching or filtering by tag, and any index for it.
- Blocking offensive words.
- A limit on how many listings a user can add.

## The column

`listings.tags`: `text[]`, `not null`, default empty list.

The database refuses a row unless its tags follow all of these:

- At most 5 tags. None is fine.
- A plain one-dimensional list with no missing (`null`) entries.
- Each tag has 1 to 15 characters.
- No space at the start or end of a tag.
- No control characters, such as line breaks and tabs.
- No two tags that differ only in capitals ("Nike" and "nike").

Tags are stored as typed and keep their order.

A check constraint cannot look at each item of a list by itself, so the rules go
in a function, `public.is_valid_listing_tags(text[])` (`immutable`, empty
`search_path`), used by the constraint `listings_tags_check`. `authenticated` and
`service_role` can execute it, because writing a row runs it. `public` and `anon`
cannot.

## Who can write what

- `authenticated` gets `insert` and `update` on `tags`. Row security already
  limits this to the seller's own listings.
- `authenticated` loses `insert` and `update` on `is_featured` and `badge`. A new
  listing is therefore not featured and has no badge. Existing values stay.
- Reading is unchanged: anyone who can read a listing can read its tags.

## Tags for the sample listings

Each listing is matched by `id` and title, and only changed while its tags are
empty. Changing them also moves its `updated_at`, which is expected.

| id  | Title                              | Tags                                         |
| --- | ---------------------------------- | -------------------------------------------- |
| 1   | Floral Midi Dress                  | `floral`, `summer`, `midi`                   |
| 2   | Linen Blazer — Cream               | `linen`, `cream`, `smart casual`             |
| 3   | Curve Wide-Leg Jeans               | `denim`, `wide leg`, `curve`                 |
| 4   | Ribbed Crop Top                    | `ribbed`, `crop top`                         |
| 5   | Silk Blouse                        | `silk`, `office`                             |
| 6   | 501 Jeans — Stonewash              | `Levi's`, `501`, `denim`, `stonewash`        |
| 7   | Tech Fleece Hoodie                 | `Nike`, `tech fleece`, `streetwear`          |
| 8   | Oxford Shirt                       | `cotton`, `preppy`                           |
| 9   | Track Jacket                       | `Adidas`, `sportswear`, `retro`              |
| 10  | Slim Chinos — Navy                 | `navy`, `slim fit`                           |
| 11  | Classic Check Scarf                | `Burberry`, `check`, `winter`                |
| 12  | Leather Crossbody Bag              | `leather`, `crossbody`                       |
| 13  | Floral Midi Dress                  | `floral`, `wedding guest`                    |
| 14  | Girls Party Dress                  | `kids`, `party`                              |
| 15  | Kids Trainers — White              | `Nike`, `kids`, `white`                      |
| 16  | Boys Puffer Jacket                 | `kids`, `puffer`, `winter`                   |
| 17  | Knitted Throw Blanket              | `knitted`, `cosy`                            |
| 18  | Ceramic Vase Set                   | `ceramic`, `home decor`                      |
| 19  | Linen Duvet Cover                  | `linen`, `bedding`                           |
| 20  | WH-1000XM4 Headphones              | `Sony`, `wireless`, `headphones`             |
| 21  | AirPods (3rd Gen)                  | `Apple`, `wireless`                          |
| 22  | Kindle Paperwhite 11th Gen         | `e-reader`                                   |
| 23  | Eras Tour Vinyl LP                 | `vinyl`, `Taylor Swift`, `music`             |
| 24  | PlayStation 5 DualSense Controller | `PS5`, `gaming`                              |
| 25  | Architecture Skyline Set           | `LEGO`, `brand new`                          |
| 26  | Watercolour Set                    | `art`, `painting`, `brand new`               |
| 27  | Vintage OneStep Camera             | `vintage`, `retro`, `film`, `instant`, `80s` |
| 28  | Beginner's Knitting Starter Kit    | `knitting`, `craft`, `beginner`              |
| 29  | Running Shorts                     | `running`, `gym`                             |
| 30  | TPE Yoga Mat                       | `yoga`, `fitness`, `brand new`               |

## Changes

- One new migration with the function, the column, the constraint, the grants and
  the sample tags. It is applied to the Supabase project, and the file has the
  same SQL and version as what is applied.
- `types/database.ts` gets the new column and function.
- `docs/nextjs-stack-rules.md` notes that sellers cannot write `public_id`,
  `is_featured` or `badge`.

## Tests

Checked against the database, each write inside a rolled-back transaction, as a
signed-in seller on their own listing:

- Accepted: no tags, 5 tags, a 15-character tag, and "100% cashmere".
- Refused: 6 tags, a 16-character tag, an empty tag, a space at either end, a
  line break, a `null` entry, a nested list, and "Nike" with "nike".
- The seller cannot insert or update `is_featured` or `badge`, and can still
  insert and update a listing otherwise.
- All 30 sample listings have the tags in the table above.

## Done when

- The checks above pass.
- The security advisor shows no new warning.
- The database still rebuilds (`docs/database-rebuild-test.md`).
- Typecheck, lint, format check, tests and build pass.
