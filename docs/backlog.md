# Backlog

Small items that are not blockers and can be done later. They are not part of a spec. When one is done, remove it from this list and mention it in the entry in `docs/project-progress.md`.

## How to use this file

- Add an item when work is deferred on purpose, with enough detail to pick it up later.
- Keep each item short: what to do, where it came from, and why it was deferred.

## Items

### Check the field error balloons on narrow screens

- **What:** Check the balloons on `/sign-in` and `/sign-up` at 360px, 390px, 430px, and at 200% zoom. Look for text cut off, sideways scroll, and on sign-in whether the Password balloon covers the "Forgot password?" link.
- **From:** `specs/completed/11-field-error-popovers`. Only 1280px and 500px were checked.
- **Why deferred:** Headless Edge has a minimum window width. Load the page in a 390px iframe (as spec 07 did) or use phone-width dev tools. It is not a blocker.

### Check the header's "Sign out" button at 390px

- **What:** Check that the signed-in header (the "Sign out" button replacing "Sign in") fits on one row at 360px, 390px, and 430px, with the 44px tap target, and that nothing wraps badly.
- **From:** `specs/10-email-password-auth`. Only 1280px was checked by eye.
- **Why deferred:** Headless Edge has a minimum window width. Load the page in a 390px iframe (as spec 07 did) or use phone-width dev tools. It is not a blocker.

### Adopt Zod for form validation

- **What:** Replace the hand-written validator in `lib/auth/validate-credentials.ts` with Zod schemas (the Next.js authentication guide uses Zod for form validation), and use the same approach for future forms.
- **From:** `specs/10-email-password-auth`. The user chose a small hand-written validator for now.
- **Why deferred:** The auth forms have only two fields and two rules, and it adds a dependency. Worth doing once more forms exist (listings, checkout), in its own spec.

### Check the sign-in and sign-up pages at 390px

- **What:** Compare `/sign-in` and `/sign-up` with the mobile design (`SignInMobile.dc.html` and `SignUpMobile.dc.html` in the design canvas, <https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>) at 390px wide. Check the frame, text block, card, fields, and buttons, and that there is no horizontal scroll at 360px, 390px, and 430px.
- **From:** `specs/09-auth-screens`. Only 1280px was compared by eye.
- **Why deferred:** Headless Edge has a minimum window width, so 390px could not be rendered. Load the page in a 390px iframe (as spec 07 did), or use the browser's phone-width dev tools. It is not a blocker.
