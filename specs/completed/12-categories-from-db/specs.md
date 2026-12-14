# Spec 12: Navbar categories from the database

## Goal

The header's category bar (`components/layout/CategoryBar.tsx`) hardcodes nine category names. Move them into a Supabase table and have the bar read them from there. What the user sees does not change.

## Depends on

- Spec 08 (Supabase clients) and the header from spec 03.

## Scope

In scope:

- A new `public.categories` table, with Row Level Security on and a public read policy.
- Seeding the nine current categories in their current order.
- A server-side function that reads the categories, with a test.
- `CategoryBar` showing the categories from that function, with its test updated.

Out of scope:

- The "Shop by category" chips on the landing page (`CategoryChips`). They have icons and are a separate list.
- Category pages and real category links. Links stay `href="#"`.
- Sub-categories, an admin screen, and writes of any kind from the app.
- Caching. All routes are already dynamic.

## Decisions

Defaults chosen because the request did not say. Change them before implementing if wrong:

1. **Columns:** `id` (bigint identity, primary key), `name` (text, not null, unique), `slug` (text, not null, unique), `position` (integer, not null, unique), `created_at`. `slug` is for the later category pages. `position` sets the order in the bar.
2. **Access:** `anon` and `authenticated` can `select` only. No insert, update, or delete policy, so the app cannot change categories. Edits are made in the Supabase dashboard or by a migration.
3. **Failure:** if the read fails, the bar shows no categories rather than throwing, like `isSignedIn`. The header must never break a page.

## Requirements

1. Apply a migration `create_categories_table` that creates the table, enables RLS, adds a `select` policy for `anon, authenticated`, grants `select` to those roles, and inserts nine placeholder rows (the names the bar showed at the time). The names are not fixed: the real list will be decided later and edited in the database, so nothing in the code or tests may depend on a specific name.
2. Check the result with `list_tables` and run `get_advisors` for security. Fix any warning the table caused.
3. Add `types/category.ts` with a `Category` type (`id`, `name`, `slug`), named for the domain.
4. Add `lib/categories/get-categories.ts`: `getCategories(): Promise<Category[]>`. It uses the server client, orders by `position`, and returns `[]` on any error.
5. `Header` stays a Server Component and fetches the categories, then passes them to `CategoryBar` as a prop. `CategoryBar` is presentational. If the list is empty it renders nothing.
6. Remove the hardcoded `CATEGORIES` list.
7. Tests: `getCategories` (ordered result, error gives `[]`), `CategoryBar` (renders given categories in order, renders nothing when empty), `Header` (mocks the async parts).
8. Run typecheck, lint, format check, tests, and build. Check the running page shows the categories that are in the table.

## Done when

- The bar shows the categories from the table, in the table's order, with the same look as before.
- No category names are hardcoded in the component.
- The checks pass and the progress tracker is updated.
