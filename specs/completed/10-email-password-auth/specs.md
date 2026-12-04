# Spec 10: Email and password authentication

## Goal

Make the `/sign-up` and `/sign-in` pages work. A visitor can create an account with an email and a password, sign in, and sign out, using Supabase Auth with the SSR approach (`@supabase/ssr`, cookie sessions). The header shows "Sign out" instead of "Sign in" while a user is signed in.

Credentials are stored by Supabase in its built-in `auth.users` table (email and hashed password). This spec adds no tables of its own.

## Depends on

- Spec 08: Supabase clients (`lib/supabase/server.ts`, `client.ts`), `proxy.ts` session refresh.
- Spec 09: the `/sign-in` and `/sign-up` screens, `EmailField`, `PasswordInput`, `AuthCard`, `AuthFrame`.

## Decisions

Decided with the user before writing this spec:

1. **No email confirmation for now.** Signing up signs the user in at once. Confirming with a 6-digit code is the next spec (a modal is already designed for it).
2. **No table of our own.** Only `auth.users`. No migration, no `profiles` table. Add a profiles table when something needs a username or avatar.
3. **Hand-written validation.** No Zod now. Adopting Zod is in `docs/backlog.md`.
4. **Scope beyond sign-up and sign-in:** the header shows the signed-in state and sign-out is implemented. Nothing else (see Out of scope).

## Scope

In scope:

- Server Actions `signUp`, `signIn`, `signOut`.
- Server-side validation of email and password, with a small tested validator.
- Mapping Supabase errors to short, safe messages.
- Wiring `SignInForm` and `SignUpForm` to the actions, with field errors and pending state.
- The sign-in error alert from the design.
- Header: "Sign in" link when signed out, "Sign out" button when signed in.
- Removing the "6-digit code" sentence from the sign-up page, because it is no longer true.
- Tests for all of the above.

Out of scope:

- Email confirmation, the Verify screens, resending codes (next spec).
- "Forgot password?" and password reset. The link stays `href="#"`.
- Redirecting signed-in users away from `/sign-in` and `/sign-up`.
- Route protection and any page that requires a user.
- A `profiles` table, usernames, avatars, or any migration or Row Level Security change.
- Social or magic-link sign-in.
- Zod (backlog).
- Fixing anything outside this spec that looks wrong. Note it under "Known gaps / next steps" instead.

## Requirements

### 1. Supabase dashboard settings (user action)

These cannot be changed through the Supabase MCP tools. Ask the user to do them, and wait for confirmation before the manual check:

- Authentication, Providers, Email: **Confirm email OFF**. With it on, `signUp` returns no session and the user would not be signed in.
- Authentication, Password policy: **minimum length 8**. The default is 6, and the form says "Use at least 8 characters."

### 2. Types

- `types/auth.ts` exports `AuthFormState`:
  `{ errors?: { email?: string[]; password?: string[] }; message?: string } | undefined`.
  It is shared by the actions and the forms, so it lives in `types/` per the project rules.

### 3. Validation (`lib/auth/validate-credentials.ts`)

- Pure function(s), no Supabase, no I/O. Input is the raw values from `FormData`. Output is the trimmed values or the field errors.
- Email: trimmed, not empty, and looks like an email (one `@`, something on both sides, a dot in the domain). Do not try to match the full email standard. Supabase is the final judge.
- Sign up password: at least 8 characters. Do not trim or alter it.
- Sign in password: only checked to be non-empty. Do not apply the length rule on sign-in, so users with older passwords are not locked out by a client-side rule.
- Values that are not strings (a missing field or a `File`) count as empty.

### 4. Server Actions (`lib/auth/actions.ts`, `"use server"`)

- Signatures follow `useActionState`: `(state: AuthFormState, formData: FormData) => Promise<AuthFormState>`. `signOut` takes no arguments.
- Each action creates its client with `createClient` from `lib/supabase/server.ts`. Never use the browser client here.
- `signUp`: validate, then `supabase.auth.signUp({ email, password })`. On success `redirect("/")`.
- `signIn`: validate, then `supabase.auth.signInWithPassword({ email, password })`. On success `redirect("/")`.
- `signOut`: `supabase.auth.signOut()`, then `redirect("/")`.
- `redirect()` throws, so call it outside any `try/catch`, after the result is checked.
- Return early with field errors if validation fails, without calling Supabase.
- Map errors by `error.code` (a stable string), never by the message text, and never show Supabase's raw message:

  | Case                                                    | Message shown                                                             |
  | ------------------------------------------------------- | ------------------------------------------------------------------------- |
  | `invalid_credentials`                                   | "That email and password don't match. Check them and try again." (design) |
  | `user_already_exists`                                   | email field error: "An account with this email already exists."           |
  | `email_address_invalid`                                 | email field error: "Enter a valid email address."                         |
  | `weak_password`                                         | password field error: "Choose a stronger password."                       |
  | `over_request_rate_limit`, `over_email_send_rate_limit` | "Too many attempts. Try again later."                                     |
  | anything else, or a thrown error                        | "Something went wrong. Try again."                                        |

  The Supabase docs do not list the exact codes. **Verify them against the real project** (wrong password, existing email, short password) and fix the table here if they differ, telling the user. The sign-in message must not reveal whether the email exists.

  Verified against the real project on 2026-12-04: `weak_password` (HTTP 422), `email_address_invalid` (HTTP 400, Supabase rejects `example.com`), `over_email_send_rate_limit` (HTTP 429, seen while "Confirm email" was on), `user_already_exists` (HTTP 422), and `invalid_credentials` (HTTP 400).

- Never log passwords or full error objects.

### 5. Forms

- `SignInForm` and `SignUpForm` become Client Components using `useActionState` (pattern: `node_modules/next/dist/docs/01-app/02-guides/authentication.md`). Keep the `"use client"` boundary on the forms, not on the pages.
- `<form action={formAction}>`, and the button is `type="submit"` and disabled while pending.
- Inputs keep their `name` attributes (`email`, `password`) and `autocomplete` values. Keep the entered email after a failed submit (React resets uncontrolled forms after an action, so set `defaultValue` from the returned state, or return the email in the state if needed. Never return the password).
- `EmailField` and `PasswordInput` accept an optional `error` prop: set `aria-invalid`, link the message with `aria-describedby`, and show it as text in the `error` colour. On sign-up the password field's `aria-describedby` points at both the hint and the error.
- The sign-in `message` is shown in the alert from the design (`project/SignIn.dc.html`, spec 09 left it out). Read the design for the exact look. Use `role="alert"`. On sign-up a `message` shows in the same style.
- Remove "We'll email you a 6-digit code to confirm your address." from the sign-up page and keep the Terms and Privacy sentence. Update `app/sign-up/page.test.tsx`.

### 6. Header

- `Navbar` stays a Server Component and becomes `async`. It reads the user with `supabase.auth.getClaims()` through `createClient` from `lib/supabase/server.ts`. `getClaims()` validates the token. Never use `getSession()` on the server.
- Signed out: the "Sign in" link to `/sign-in`, as today.
- Signed in: a "Sign out" button inside `<form action={signOut}>`, styled like the nav links (including the 44px mobile tap target). It is the only change to the header.
- If reading the user fails or Supabase is unreachable, treat the visitor as signed out. The header must never throw.
- Test both states with the server client mocked.

### 7. Trade-off to record

- `cacheComponents` is not enabled in `next.config.ts`. Reading cookies in the header (root layout) makes every page render per request, so the home page loses static prerendering. This is accepted for now. Record it in the tracker.

## Implementation plan

Do these in order. Run the checks after each step that changes code.

1. **Read first.** All of `docs/`, `docs/project-progress.md`, the Next.js guides for authentication, forms (`useActionState`), `redirect`, and `cookies` in `node_modules/next/dist/docs/`, and the Supabase docs for password auth with `@supabase/ssr`. Open the design file for the sign-in alert.
2. **Dashboard.** Ask the user to do requirement 1 now, so it is ready for the manual check.
3. **Types and validator (test first).** `types/auth.ts`, then tests and implementation for `validate-credentials.ts`.
4. **Actions (test first).** Mock `createClient` and `next/navigation`. Cover success (redirects), validation failure (Supabase not called), `invalid_credentials`, `user_already_exists`, `weak_password`, rate limit, an unknown error code, and a thrown error.
5. **Field components.** Add the `error` prop to `EmailField` and `PasswordInput`, with tests.
6. **Forms and pages.** Wire `SignInForm` and `SignUpForm`, add the alert, remove the 6-digit sentence, update the page tests.
7. **Header.** Make `Navbar` async and add the signed-in state, with tests for both states.
8. **Manual check against the real project** (after the user confirms step 2):
   - Sign up with a new email. You land on `/`, and the header shows "Sign out".
   - Check `auth.users` with the Supabase MCP `execute_sql` (select only the email and `created_at`). The row exists and the password is not readable.
   - Reload the page: still signed in. Open `/api/health/supabase`: still `{ "ok": true }`.
   - Sign out: the header shows "Sign in".
   - Sign in with a wrong password: the alert shows. Then with the right one: signed in.
   - Sign up with the same email again, and with a 3-character password: the right messages show.
   - Delete the test user afterwards (ask first, because it is a write to the database).
9. **Final checks and tracker.** `npm run typecheck`, `lint`, `format:check`, `test`, `build`. Add the tracker entry and the "Known gaps" lines. Move `specs/10-email-password-auth` into `specs/completed/` only after the user accepts it.

## Rules to follow

- All rules in `docs/` apply: arrow functions assigned to `const`, named exports except route files, `type` over `interface`, `import type`, explicit return types on exported functions, no `any`, no `!`, no `console.log`, no commented-out code, props types above components, kebab-case for non-component files, tests next to the code and querying by role or label.
- Server Components by default. The only new `"use client"` files are the two forms.
- Use the server client in Server Actions and Server Components. No secret or `service_role` key anywhere.
- Do not add dependencies.
- Use the existing theme tokens. No arbitrary colour values and no inline `style` props.
- Read the relevant guide in `node_modules/next/dist/docs/` before writing code, as `AGENTS.md` requires. This Next.js version uses `proxy.ts` and an async `cookies()`.
- Passwords are never logged, returned in state, put in a URL, or written to the tracker or tests as real values.

## Success criteria

1. A new visitor can sign up on `/sign-up` and is signed in and sent to `/`.
2. A user can sign out and sign in again on `/sign-in`.
3. The header shows "Sign in" when signed out and "Sign out" when signed in, on desktop and at 390px.
4. Invalid input shows field errors without calling Supabase. A wrong password shows one generic message. A duplicate email and a weak password show their own messages.
5. The session survives a page reload.
6. The sign-up page no longer mentions a 6-digit code.
7. `auth.users` holds the test user's email, and nothing readable as a password.
8. Tests cover the validator, the three actions (success and each error case), the field `error` prop, both forms, and both header states, with no real Supabase calls.
9. `npm run typecheck`, `lint`, `format:check`, `test`, and `build` pass.
10. `docs/project-progress.md` has an entry naming `specs/10-email-password-auth`, with the verified error codes and the dynamic-rendering trade-off. `docs/backlog.md` still lists Zod.

## Open questions

1. **Where to send the user after sign-up and sign-in.** Default: `/`. Change only if the user says so.
2. **Redirecting signed-in users away from `/sign-in` and `/sign-up`.** Left out on purpose. Decide in a later spec.
