# Spec 19: Prices in pounds and two small fixes

## Goal

The app is mostly for the UK market, so prices show in pounds instead of euros.
Two small items are done alongside: the pages that were never checked at phone
width are checked and fixed, and the `proxy.ts` matcher is corrected.

## Scope

In scope:

- Showing listing prices in pounds.
- Checking `/sign-in`, `/sign-up` and the signed-in header at phone widths, and
  fixing what is broken there.
- Fixing the dots in the `proxy.ts` matcher.

Out of scope:

- Converting prices with an exchange rate.
- Any database change. The `price_cents` column and the `priceCents` field keep
  their names; they now hold pence.
- Supporting more than one currency.
- Catching a bad price in the formatter. This waits for the spec that builds the
  listing form (see `docs/backlog.md`).
- Phone-width checks of other pages.

## Prices in pounds

- A price keeps its number: what showed as `€18.00` shows as `£18.00`.
- `lib/listings/format-eur-price.ts` becomes `format-gbp-price.ts`, with its
  test. The function becomes `formatGbpPrice` and formats with the `en-GB`
  locale and the `GBP` currency. It still rejects a negative, fractional or
  non-finite value.
- `components/listings/GridCard.tsx` uses the new function.
- No euro sign or `EUR` is left in the app code or its tests. Old migrations,
  finished specs and earlier progress entries stay as they are.
- In `docs/backlog.md`, the item about `formatEurPrice` gets the new name and
  says it is to be done with the listing form.

## Phone-width checks

Check at 360px, 390px and 430px wide:

| What                      | Look for                                        |
| ------------------------- | ----------------------------------------------- |
| `/sign-in` and `/sign-up` | Frame, text, card, fields and buttons match the |
|                           | mobile design; no sideways scroll               |
| Field error balloons      | No text cut off, no sideways scroll, and the    |
|                           | Password balloon on sign-in does not cover      |
|                           | "Forgot password?"                              |
| Header while signed in    | "Sign out" fits on one row with the logo and    |
|                           | "Sell", nothing wraps badly, 44px tap target    |

Also check the balloons at 200% zoom (a 640px wide viewport).

- The mobile design is `SignInMobile.dc.html` and `SignUpMobile.dc.html` in the
  design canvas, <https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>.
- Use a real phone-sized viewport, for example Playwright driving the installed
  Edge, set up outside the repo. Do not add it to the project's dependencies.
- The signed-in header needs an account. Create a temporary one for the check and
  delete it afterwards.
- Fix only what fails the table above. Layout at 768px and wider must not change.
- If everything passes, no layout code changes.

## Proxy matcher

The matcher in `proxy.ts` is a normal string, so `\.` reaches Next.js as `.`,
which means "any character". The proxy therefore also skips paths that only end
in those letters, such as `/topng`, and does not refresh the session there.

- Write the dots as `\\.`, both before the image extensions and in
  `favicon.ico`.
- The matcher stays a plain string in the file, because Next.js reads it at build
  time.

## Tests

- `formatGbpPrice` formats pence as pounds, including `0`, `1` and a value with
  a thousands separator, and rejects bad values.
- The listing card shows the price in pounds.
- A new `proxy.test.ts`, using `unstable_doesProxyMatch` from
  `next/experimental/testing/server`: the proxy skips `/favicon.ico`,
  `/image001.webp` and `/_next/static/…`, and runs on `/`, `/sell` and `/topng`.
- A layout fix gets a test where it changes something a test can see. The test
  environment does not measure layout, so the rest is checked in the browser.

## Done when

- The home page shows every price with `£`.
- Every row of the phone-width table has been checked, and anything that failed
  is fixed. The progress entry records the result.
- The three phone-width items are removed from `docs/backlog.md`.
- The proxy tests pass, and the matching note is removed from "Known gaps" in
  `docs/project-progress.md`.
- Typecheck, lint, format check, tests and build pass.
