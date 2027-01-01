# Backlog

Small items that are not blockers and can be done later. They are not part of a spec. When one is done, remove it from this list and mention it in the entry in `docs/project-progress.md`.

## How to use this file

- Add an item when work is deferred on purpose, with enough detail to pick it up later.
- Keep each item short: what to do, where it came from, and why it was deferred.

## Items

### A list of brands to choose from

- **What:** A `brands` table that sellers pick from when listing an item, while still being able to type a brand that is not in it.
- **From:** The user, while planning spec 27.
- **Why deferred:** A later step. Brand stays free text for now.

### Item page buttons, postage and returns

- **What:** Add "Buy now", save, "Make an offer" and the postage, buyer protection and returns box to the item page. Use the design's wording, or example wording agreed with the user when writing the spec. The user then agrees the final wording with the team, and a later spec changes it.
- **From:** The user, while planning spec 26.
- **Why deferred:** The user wants these built last.

### Item pages for sold and other hidden listings

- **What:** Spec 20 shows an item page only for an `active` listing from an `active` seller. Drafts, sold items and items from suspended or deleted sellers show "not found", even to their own seller. Decide later who else should see them, for example a seller opening their own sold item.
- **Seller viewing their own item:** The read policies already let a signed-in seller read their own listings and images in any status, so this needs a change to the query and the page, not to the database.
- **Everyone viewing sold items (as Vinted does):** This needs a change to the read policies.
- **From:** `specs/20-item-page`, discussed with the user.
- **Why deferred:** The placeholder page only needs public items for now.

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

### Make `formatGbpPrice` safe against a bad price

- **When:** Do this with the listing form on `/sell`.
- **What:** `formatGbpPrice` throws a `RangeError` for a negative, fractional or non-finite value, and a throw while rendering a card would break the home page. Database constraints keep prices between 1 and 100,000,000 cents, so this cannot happen today. Decide whether to catch it where a card is built if prices ever come from another source.
- **From:** `specs/completed/13-listings-database-and-storage`.
- **Why deferred:** Not reachable with the current data.

### Adopt Zod for form validation

- **What:** Replace the hand-written validator in `lib/auth/validate-credentials.ts` with Zod schemas (the Next.js authentication guide uses Zod for form validation), and use the same approach for future forms.
- **From:** `specs/10-email-password-auth`. The user chose a small hand-written validator for now.
- **Why deferred:** The auth forms have only two fields and two rules, and it adds a dependency. Worth doing once more forms exist (listings, checkout), in its own spec.
