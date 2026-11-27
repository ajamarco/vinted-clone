# Spec 08: Supabase integration

## Goal

Connect the app to the new Supabase project, even though the database is still empty. After this spec, the Next.js app can create a Supabase client in every place it needs one (Server Components, Route Handlers and Server Actions, Client Components, and the proxy), keeps the user's session cookies fresh, and has a working check that proves the connection. No tables, no real data, and no sign-in screens yet.

This spec also changes the project's stack: **Supabase replaces both the separate backend (`localhost:8000`) and Clerk**. The rules in `docs/` are updated as part of the work.

## Depends on

- Specs 01 to 07 (all in `specs/completed/`). Nothing in the existing UI changes.

## Decisions

These were decided with the user before writing this spec:

1. **Database access:** The frontend talks to Supabase directly. The rule "the frontend never talks to the database directly" and the `localhost:8000` backend are removed from `docs/nextjs-stack-rules.md`.
2. **Auth:** Supabase Auth replaces Clerk. This spec only builds the plumbing (clients and session refresh). The sign-in and sign-up screens, and the "Sign in" link in the header, are a later spec.

## Scope

In scope:

- Installing `@supabase/supabase-js` and `@supabase/ssr`.
- Adding the Supabase client blocks with the shadcn registry, then making the generated files follow the project rules.
- Environment variables: `.env.local` (not committed) and a committed `.env.example`.
- Three client helpers (browser, server, proxy) and a `proxy.ts` that refreshes the session.
- A connection check, with a test.
- Installing the Supabase agent skills.
- Updating `docs/nextjs-stack-rules.md` (and README if it mentions the backend or Clerk).

Out of scope:

- Creating tables, migrations, Row Level Security policies, or seed data. The DB is empty, and the schema is a later spec.
- Replacing the hardcoded sample listings with DB data.
- Sign-in, sign-up, and sign-out pages and components. Route protection.
- Generated database types (`supabase gen types`). Add them when the first table exists.
- Stripe and Vercel Blob. They stay in the stack rules unchanged. (Storage may later move to Supabase Storage. That needs its own decision.)
- Any visual change to the landing page.

## Requirements

### 1. Install packages

- Run `npm install @supabase/supabase-js @supabase/ssr`. Both are runtime dependencies.
- Commit the updated `package.json` and `package-lock.json`.

### 2. shadcn registry blocks

- Run `npx shadcn@latest add @supabase/supabase-client-nextjs`. If the CLI cannot resolve the `@supabase` namespace, add the registry to `components.json` first (check the Supabase library docs for the registry URL) and tell the user.
- Read every file the block adds before keeping it. Generated code does not get a pass on the project rules. Make it match `docs/personal-coding-rules.md`: arrow functions assigned to `const`, named exports, `import type`, explicit return types on exported functions, no `any`, no non-null assertions, kebab-case file names.
- Keep the generated files in `lib/supabase/` (see requirement 4). If the block puts files elsewhere, move them and fix the imports.
- If the block adds extra UI components or dependencies that nothing in this spec uses, remove them and note it in the tracker.

### 3. Environment variables

- Create `.env.local` with:
  - `NEXT_PUBLIC_SUPABASE_URL` — the project URL.
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — the publishable key (it is designed to be public and relies on RLS for safety).
- `.env.local` is already ignored by git (`.env*` in `.gitignore`). Do not commit real values, and do not paste them into the spec, the tracker, or code.
- Add `.env.example` with the same two names and placeholder values, and allow it in `.gitignore` with `!.env.example`.
- Never use the `service_role` / secret key in this app's frontend code. If a server-only key is needed later, it goes in a variable without the `NEXT_PUBLIC_` prefix and gets its own spec.
- Read the `node_modules/next/dist/docs/01-app/02-guides/environment-variables.md` guide first. `NEXT_PUBLIC_` values are inlined at build time, so the same two variables must be set in the Vercel project settings (and a redeploy done) before the deployed site can connect.
- Tests do not load `.env.local` (Next skips it when `NODE_ENV` is `test`), so tests must not depend on real values.

### 4. Client helpers

Create these in `lib/supabase/`:

| File        | Used from                                         | Based on                                                   |
| ----------- | ------------------------------------------------- | ---------------------------------------------------------- |
| `client.ts` | Client Components (`"use client"`)                | `createBrowserClient` from `@supabase/ssr`                 |
| `server.ts` | Server Components, Route Handlers, Server Actions | `createServerClient` with `cookies()` from `next/headers`  |
| `proxy.ts`  | The root `proxy.ts` only                          | `createServerClient` with the request and response cookies |

- Each exports one named, typed function (for example `createClient`, and `updateSession` for the proxy helper). Create a new client per call. Do not keep a module-level client, because on the server a shared client would mix users.
- In this Next.js version `cookies()` is async. Read `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/cookies.md` and use the current API.
- The server client's cookie `setAll` must tolerate being called from a Server Component, where cookies cannot be written. The proxy refreshes the session, so ignoring that failure there is correct. Add a short comment saying so.
- A missing env variable must fail with a clear error message that names the variable. Do not use `!` to hide it. Put the check in one shared place, such as `lib/supabase/env.ts`, instead of repeating it in three files.
- Use the publishable key only. These helpers never take a secret key.

### 5. Proxy (session refresh)

- Read `node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md` first. In Next.js 16 the file is `proxy.ts` (not `middleware.ts`) and sits at the project root, next to `app/`.
- Add `proxy.ts` that calls `updateSession` from `lib/supabase/proxy.ts`. It refreshes the auth cookies on each matched request and passes the updated cookies on in the response.
- The matcher skips static files and images (`_next/static`, `_next/image`, `favicon.ico`, and image extensions such as `.svg`, `.png`, `.jpg`, `.webp`).
- Use `supabase.auth.getClaims()` (or the call the current Supabase docs recommend) to validate the session. Do not trust `getSession()` on the server. Check the Supabase docs for the current recommendation when implementing.
- The proxy does no redirects and no route protection in this spec. With no signed-in users, it must change nothing about what visitors see.
- If Supabase is unreachable or the env variables are missing, the proxy must not break page loads for the public landing page. Decide and write down in the tracker whether it fails open (recommended) or fails with an error.

### 6. Connection check

- Add a server-side function `checkSupabaseConnection` in `lib/supabase/check-connection.ts`. It creates a server client and makes the cheapest real request that works with an empty database (for example `supabase.auth.getClaims()` or a request to the auth health endpoint). It returns a typed result such as `{ ok: true } | { ok: false; reason: string }`. It never throws and never returns secrets.
- Expose it as a Route Handler `app/api/health/supabase/route.ts` (named `GET`). It returns JSON `{ ok: true }` with status 200, or `{ ok: false }` with status 503. It does not return the error's internal details to the caller.
- A visit to the route in `npm run dev` with the real `.env.local` shows `{ "ok": true }`. Record this manual check in the tracker.
- Unit-test `checkSupabaseConnection` with the Supabase client mocked: success, an error result from Supabase, and a thrown error. Test the route's status codes. Tests query behaviour, not implementation.

### 7. Agent skills

- Run `npx skills add supabase/agent-skills`.
- Look at what it installed (where it wrote files, and what the skills say) before committing it. Third-party instructions end up in the agent's context, so read them. If the CLI writes outside the project or changes `AGENTS.md`, `CLAUDE.md`, or `docs/`, stop and ask the user.
- Record the install location in the tracker, so a later agent knows the skills exist.

### 8. Update the project docs

- `docs/nextjs-stack-rules.md`:
  - Stack list: add Supabase (`@supabase/supabase-js`, `@supabase/ssr`) for database and auth; remove Clerk.
  - Remove the "backend runs on localhost:8000, frontend never talks to the database" paragraph. Replace it with the new rules: data and auth go through Supabase; use `lib/supabase/server.ts` in Server Components, Route Handlers and Server Actions; `lib/supabase/client.ts` only in Client Components; never use a secret key in the frontend; the publishable key is the only key in `NEXT_PUBLIC_` variables.
  - Add `lib/supabase/` and `proxy.ts` to the project structure section.
  - Keep "Fetch initial page data in Server Components" and tie it to the server client.
  - Keep Stripe and Vercel Blob lines unchanged, and add a one-line note that they are not touched by this spec.
- `README.md`: update only if it mentions the backend or Clerk.
- Do not edit earlier tracker entries. Add a new entry for this work.
- Add "Known gaps" lines for: no schema or RLS yet, no auth UI, and the sample listings are still hardcoded.

## Implementation plan

Do these in order. Run the checks after each step that changes code.

1. **Read first.** All of `docs/`, the three Next.js guides named above (proxy, environment variables, cookies), and the current Supabase docs for Next.js with `@supabase/ssr` (server client, proxy, `getClaims`). The Supabase docs change often, so prefer them over memory.
2. **Packages.** `npm install @supabase/supabase-js @supabase/ssr`. Check that `npm run build` still passes.
3. **Env.** Create `.env.local` and `.env.example`, update `.gitignore`. Confirm `git status` does not show `.env.local`.
4. **shadcn block.** Run the `add` command, inspect the generated files, then reshape them into `lib/supabase/{env,client,server,proxy}.ts` following the rules.
5. **Proxy.** Add `proxy.ts` and its matcher. Run `npm run dev`, load `/` and confirm the page is unchanged and no errors show in the terminal.
6. **Connection check (test first).** Write the tests for `checkSupabaseConnection` and the route, watch them fail, then implement.
7. **Manual check.** With the real `.env.local`, open `/api/health/supabase` and confirm `{ "ok": true }`. Then temporarily break the URL and confirm a 503 and that `/` still loads (requirement 5), and restore it.
8. **Agent skills.** Run `npx skills add supabase/agent-skills` and review what it installed (requirement 7).
9. **Docs.** Update `docs/nextjs-stack-rules.md` and README (requirement 8).
10. **Vercel.** Tell the user to add the two env variables to the Vercel project and redeploy. Claude cannot do this from here.
11. **Final checks and tracker.** `npm run typecheck`, `lint`, `format:check`, `test`, `build`. Add the tracker entry, then move `specs/08-supabase-integration` into `specs/completed/` (only if the user accepts it).

## Rules to follow

- All rules in `docs/` apply, as amended by requirement 8.
- Server Components by default. The only new `"use client"` code allowed is whatever the shadcn block strictly needs, and none is expected in this spec.
- No `any`, no `!`, no `console.log`, no commented-out code. Explicit return types on exported functions.
- No secrets in the repo, the tracker, or test fixtures.
- Read the relevant guide in `node_modules/next/dist/docs/` before writing code, as `AGENTS.md` requires. This version of Next.js uses `proxy.ts` and an async `cookies()`.

## Success criteria

The spec is done when all of these are true:

1. `@supabase/supabase-js` and `@supabase/ssr` are in `package.json`.
2. `lib/supabase/` has the env check, browser client, server client, and proxy helper, all following the personal coding rules.
3. `proxy.ts` refreshes the session and the landing page looks and behaves exactly as before.
4. `.env.local` is not tracked by git, and `.env.example` is committed with placeholders only. No key or URL value appears in tracked files.
5. `GET /api/health/supabase` returns `{ "ok": true }` (200) against the real project, and `{ "ok": false }` (503) when the connection fails, with no internal error details in the body.
6. Tests cover the connection check and the route, and do not need real env values.
7. The Supabase agent skills are installed and their location is recorded.
8. `docs/nextjs-stack-rules.md` no longer mentions the `localhost:8000` backend or Clerk, and describes how to use the Supabase clients.
9. `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test`, and `npm run build` pass.
10. `docs/project-progress.md` has a new entry for this spec, naming `specs/08-supabase-integration`, and records the proxy failure behaviour, the shadcn block's changes, and the skills location.

## Open questions

1. **Proxy failure mode:** should the proxy fail open (recommended: log nothing sensitive and let the page load) or return an error when Supabase is unreachable? Default to fail open unless the user says otherwise.
2. **Image storage:** Vercel Blob stays for now. Should a later spec move listing photos to Supabase Storage? Not decided here.
