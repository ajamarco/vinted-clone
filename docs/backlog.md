# Backlog

Small items that are not blockers and can be done later. They are not part of a spec. When one is done, remove it from this list and mention it in the entry in `docs/project-progress.md`.

## How to use this file

- Add an item when work is deferred on purpose, with enough detail to pick it up later.
- Keep each item short: what to do, where it came from, and why it was deferred.

## Items

### Legal erasure and Storage files for deleted accounts

- **What:** Spec 16 keeps everything when an account is suspended or deleted (a `status` column hides the listings, nothing is removed). If the law (GDPR or similar) requires removing a deleted user's data, decide with the team what goes and what stays (sold listings may have to be kept for finance records), anonymise the profile name and email, and remove the user's files from the `listing-images` bucket through the Storage API from a server-side flow with a server-only secret key (never `NEXT_PUBLIC_`). Never remove `seed/image001.webp`: all 30 seed listings share it.
- **Not a database trigger:** Supabase's Storage docs say never to delete Storage data with SQL, because deleting `storage.objects` rows leaves the real file orphaned.
- **From:** `specs/16-profile-status`, discussed with the user.
- **Why deferred:** A team and legal decision, and no user has uploaded a listing image yet.

### Stop sign-up from revealing which emails are registered

- **What:** Signing up with an email that already has an account shows "An account with this email already exists." under the Email field. Anyone can use this to test whether an email is registered with us (account enumeration), which helps scammers and phishers. Show the same neutral result whether or not the email exists, for example "If this email can be used, we sent you a message to continue", and do not show a field-level "already exists" error.
- **Where:** `lib/auth/map-auth-error.ts` (the `user_already_exists` case, and its test) and the sign-up flow in `lib/auth/actions.ts`. Sign-in is already fine: it says "That email and password don't match" for both a wrong email and a wrong password.
- **Note:** As I understand it, Supabase only reports an existing email at sign-up when "Confirm email" is off. With it on, Supabase hides the difference itself, and the app then shows the same "check your email" screen for everyone. So the real fix is probably tied to the email-code confirmation work already listed in "Known gaps / next steps". Check this against the Supabase docs before designing it.
- **Also check later:** the "Forgot password?" flow must not reveal whether an email exists either, and rate limiting on sign-up and sign-in attempts.
- **From:** the user, while testing spec 14 (signing up twice with the same email).
- **Why deferred:** It is not part of spec 14, and the proper fix depends on turning on email confirmation.

### Add a separate listing-card type

- **What:** Spec 13 asks for "an explicit listing-card shape". `Listing` in `types/listing.ts` was changed in place instead. Add a `ListingCard` type (only the fields the card needs) if listings later need more fields than the card.
- **From:** `specs/completed/13-listings-database-and-storage`.
- **Why deferred:** `Listing` already contains only card fields today, so nothing is exposed that should not be.

### Remove the temporary seed-upload Auth user and Storage policy

- **What:** In the Supabase dashboard, hard-delete the `spec13-storage-uploader` Auth user (now soft-deleted and banned) and drop its one-time policy on `storage.objects` (now set to always deny).
- **From:** `specs/completed/13-listings-database-and-storage`. The MCP server required explicit confirmation for a hard delete or drop.
- **Why deferred:** Both are inert, so there is no risk in waiting.

### Make `formatEurPrice` safe against a bad price

- **What:** `formatEurPrice` throws a `RangeError` for a negative, fractional or non-finite value, and a throw while rendering a card would break the home page. Database constraints keep prices between 1 and 100,000,000 cents, so this cannot happen today. Decide whether to catch it where a card is built if prices ever come from another source.
- **From:** `specs/completed/13-listings-database-and-storage`.
- **Why deferred:** Not reachable with the current data.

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
