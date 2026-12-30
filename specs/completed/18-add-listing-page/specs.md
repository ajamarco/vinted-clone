# Spec 18: Add listing page

## Goal

Signed-in users get a page for adding a new listing, reached from the "Sell" and
"List an item" buttons and links. Visitors who are not signed in are sent to
sign in first, and then land on that page.

The listing form comes later. For now the page is a placeholder.

## Scope

In scope:

- A new `/sell` page, for signed-in users only.
- Pointing "Sell" and both "List an item" links to it.
- Returning a visitor to `/sell` after they sign in or create an account.

Out of scope:

- Form fields, saving a listing, image upload, and any database change.
- Other placeholder (`#`) links.
- Checking the seller's profile status (suspended or deleted).
- Returning users to any page other than `/sell`.

## The page

- `app/sell/page.tsx` is a Server Component with the title
  "Add a listing — Wontid".
- It renders a new component, `components/listings/AddListing.tsx`, containing
  one paragraph: "Add new listing page". The component is inside a `<main>`
  element, like the other pages.
- The page calls `isSignedIn()` from `lib/auth/is-signed-in.ts`. If the result is
  false, it redirects to `/sign-in?next=/sell` before rendering anything. A
  failed check counts as signed out.
- The check is in the page, not in `proxy.ts`, which only refreshes the session.

## Links

All of these go to `/sell`, whether or not the visitor is signed in. The page
decides what happens, so the rule lives in one place.

| Link           | File                           | Today |
| -------------- | ------------------------------ | ----- |
| "Sell"         | `components/layout/Navbar.tsx` | `#`   |
| "List an item" | `components/home/Hero.tsx`     | `#`   |
| "List an item" | `components/layout/Footer.tsx` | `#`   |

The footer link is in the "Sell" group, which only shows on desktop. That stays
as it is. The other footer links keep `#`.

## Returning after sign-in

- `/sign-in` and `/sign-up` read the `next` query parameter.
- "Create an account" and "Sign in" (the links that switch between the two
  pages) keep it.
- Both forms send it to their server action, so it survives a failed attempt.
- After a successful sign-in or sign-up, the action redirects to `next` if it is
  allowed, and to `/` otherwise.

### Only allowed destinations

`next` comes from the address bar, so anyone can write a link with any value in
it. The server action accepts it only if it is exactly one of a fixed list of
paths, which today is `/sell`. Anything else, including a full address of
another site, is ignored and the user goes to `/`. A future page that needs this
is added to the list.

The list lives in one place, `lib/auth/redirect-paths.ts`, with its test next to
it.

The action does this check itself. It does not rely on the page having checked.

## Tests

- `/sell` redirects a signed-out visitor to `/sign-in?next=/sell`.
- `/sell` shows the paragraph to a signed-in user.
- "Sell" and both "List an item" links point to `/sell`.
- Sign-in and sign-up redirect to `/sell` when `next` is `/sell`.
- They redirect to `/` when `next` is missing or not allowed (for example
  `https://example.com`, `//example.com`, `/sell/../x`).
- The switch links between the two pages keep `next`.

## Done when

- A signed-out visitor who clicks any of the three links reaches the sign-in
  page, signs in or creates an account, and lands on `/sell`.
- A signed-in user who clicks any of the three links reaches `/sell` directly.
- Signing in from the header's "Sign in" link still ends on the home page.
- Typecheck, lint, format check, tests and build pass.
