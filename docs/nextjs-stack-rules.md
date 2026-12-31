# Next.js Stack Rules

These rules apply to the frontend of this project. They work together with the personal coding rules file.

## Project Stack

- Next.js (App Router, latest version)
- React (latest version)
- TypeScript in strict mode
- Redux Toolkit for client-side state
- Tailwind CSS v4
- shadcn/ui components
- Jest with React Testing Library
- Prettier with the Tailwind plugin
- Supabase for the database, authentication, and listing image storage (`@supabase/supabase-js`, `@supabase/ssr`)
- Stripe for payments, through the backend

Stripe was unchanged by the Supabase integration (spec 08). Listing images moved
to Supabase Storage in spec 13.

## Supabase

- Data and auth go through Supabase. There is no separate backend service.
- In Server Components, Route Handlers, and Server Actions, use `createClient` from `lib/supabase/server.ts` (async). Create a new client for every request. Never keep a client in a module-level variable.
- In Client Components, use `createClient` from `lib/supabase/client.ts`. Fetch initial page data on the server instead whenever possible.
- `proxy.ts` (the Next.js 16 name for middleware) refreshes the session through `lib/supabase/proxy.ts`. Do not call that helper from anywhere else.
- Read environment variables through `getSupabaseEnv` in `lib/supabase/env.ts`, so a missing variable fails with a clear message.
- The publishable key is the only Supabase key allowed in `NEXT_PUBLIC_` variables. Never use a secret or `service_role` key in frontend code. If one is needed later, keep it in a variable without the `NEXT_PUBLIC_` prefix and use it only on the server.
- Enable Row Level Security on every table in the `public` schema.
- Every account gets a `public.profiles` row from the `on_auth_user_created` trigger on `auth.users` (spec 14), named `Member ` plus six characters of the user's id. Never create profiles in application code, and never call `public.handle_new_user()` from the app; it is not executable by `anon` or `authenticated`.
- Read access on `public.profiles` is granted per column (`id`, `display_name`, `created_at`, `updated_at`, `status`), not for the whole table, and users can only update `display_name` (spec 16). A new `profiles` column is therefore private by default. If `anon` or `authenticated` should read it, grant it in the same migration that adds the column, for example `grant select (new_column) on public.profiles to anon, authenticated;`. Do the same with `grant update (...)` only if users may change it. Row policies cannot hide columns; grants decide that. Tables such as `listings` still have table-wide read grants, so check a new column's grants before adding anything private there.
- Writing to `public.listings` is also granted per column (spec 20). Sellers cannot set or change `public_id`, the code in an item's address, or `is_featured` and `badge`, which only the team decides (spec 21). A new `listings` column must be granted `insert` and `update` to `authenticated` in the migration that adds it, or sellers cannot write it.
- Store listing images in the public `listing-images` Storage bucket. Keep
  object paths under the authenticated user's ID and enforce owner-scoped
  `storage.objects` policies for writes.
- `.env.local` holds the real values and is not committed. `.env.example` lists the variable names with placeholders.

## Database migrations

- Every database change is a file in `supabase/migrations/`, with the same SQL and version as what is applied. Changes made by hand in the dashboard are not reproducible, so record them in a migration.
- State grants explicitly in the migration. Do not rely on a project's default privileges.
- `supabase/config.jsonc` keeps `auto_expose_new_tables` off, like the live project, and turns automatic migrations off so `supabase start` gives an empty database.

To check that the database still rebuilds from these files, or to set up a new project, follow `docs/database-rebuild-test.md`.

## Project Structure

- No `src/` directory. `app/` and `components/` sit at the project root.
- Routes live in `app/`.
- Shared components are grouped by type inside `components/`, for example `components/ui/`, `components/layout/`, and `components/listings/`.
- Shadcn components live in `components/ui/`.
- Supabase helpers live in `lib/supabase/`. `proxy.ts` sits at the project root next to `app/`.
- Redux code lives in `lib/store/`, with one slice file per feature.
- Shared types used by more than one component or file live in `types/`, grouped by domain, for example `types/listing.ts` and `types/order.ts`.

## Next.js App Router

- Components are Server Components by default. Add `"use client"` only when the component needs state, effects, event handlers, or browser APIs.
- Keep `"use client"` boundaries as low in the tree as possible.
- Use `next/image` for images and `next/link` for internal navigation.
- Do not use the `pages/` router.
- Fetch initial page data in Server Components. Do not fetch data in `useEffect`.
- Route files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`) must use default exports.

## React

- Use function components only. No class components.
- Follow the rules of hooks. Custom hooks must start with `use`.
- Do not use `useEffect` to derive state. Compute it during render.
- Use stable, unique IDs as `key` props. Never use array indexes as keys for lists that can change.
- Put props types directly above the component in the same file.

## Redux Toolkit

- Use Redux only for client-side state, such as filters, cart state, and UI state.
- Do not copy server data into Redux if a Server Component can fetch it.
- Create slices with `createSlice`. Keep one slice per feature.
- Access state through typed hooks (`useAppDispatch`, `useAppSelector`), never the raw `useDispatch` and `useSelector`.
- Do not mutate state outside of Immer-powered reducers.

## Tailwind CSS (v4)

- Style with utility classes in JSX. Do not use inline `style` props for layout or colours.
- Do not write custom CSS for routine styling. Use `@apply` only when a utility pattern repeats in many places.
- Use the theme tokens defined in CSS with `@theme`. Do not use arbitrary values such as `w-[137px]` unless there is no token for it.
- Brand colours and design tokens are defined in `app/globals.css`. Placeholder: `[TODO: add brand colour tokens]`.
- Let the Prettier Tailwind plugin sort class names. Do not sort them by hand.

## shadcn/ui

- Add new shadcn components with the CLI, not by copying code manually.
- Do not edit files in `components/ui/` directly unless you intend to change the shared component.
- Build feature components on top of shadcn components instead of restyling them from scratch.

## Testing

- Use Jest with React Testing Library.
- Query elements by role or label, not by class name.
