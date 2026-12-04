# Spec 09: Sign in and sign up screens (visual only)

## Goal

Build the Wontid **sign in** and **sign up** pages as they look in the design, with no logic behind them. The header's "Sign in" link goes to the sign-in page, and the sign-in and sign-up pages link to each other. The buttons, forms, and "Forgot password?" do nothing yet. Authentication (Supabase) comes in a later spec.

## Depends on

- Specs 02 to 07: design tokens, `Button`, `Input`, header, footer, mobile layout.
- Spec 08: Supabase is connected, but this spec does not use it.

## Design source

- URL: <https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK> (artifact `7cc0c49c-6fbb-4ec1-a471-c26ff929298a`).
- Read `project/SignIn.dc.html` and `project/SignUp.dc.html` (1280px) and `project/SignInMobile.dc.html` and `project/SignUpMobile.dc.html` (390px).
- The design files are the source of truth for exact values. If this spec and the design disagree, ask the user.
- Use the design for how things look. Do not copy its markup or CSS.

## Scope

In scope:

- Routes `/sign-in` and `/sign-up`, responsive (desktop and mobile layouts from the design).
- The header "Sign in" link points to `/sign-in`.
- A show/hide password button on the password fields.
- Tests for the new components and pages.

Out of scope:

- Any auth logic: submitting, validation, Supabase calls, redirects, route protection.
- The "Verify email" screens (`Verify.dc.html`, `VerifyMobile.dc.html`).
- The error alert in the sign-in design (it only shows when a login fails, which needs logic).
- The design's slim header and footer for these pages. The pages use the site's normal header and footer from the root layout (decided).
- Real routes for "Forgot password?", Terms, and Privacy. They stay `href="#"`.

## Requirements

### 1. Header link

- In `Navbar`, "Sign in" links to `/sign-in`.

### 2. Layout of both pages (`AuthFrame`)

- `main` fills the space between header and footer (`flex-1`). Vertical padding 64px on desktop and 24px on mobile (design `.auth-main`, `.main`). The content sits in the same centred container used by the rest of the site (max width 1200px, 24px side padding, 32px from 768px). On mobile the design uses 16px side padding for `main`.
- A dashed frame (2px dashed `border`, 8px radius) with an inner 1px hairline 6px inside it at 60% opacity (same pattern as the hero).
- Left: the text block with an eyebrow (12px, uppercase, 0.06em, `text-muted`), the `h1` (Fraunces 700, `-0.02em`; 36px on mobile, `clamp(2.25rem, 3vw + 1rem, 3.5rem)` from 768px, max width 14ch), and a lede (`text-muted`; 17px on mobile, 20px from 768px, max width 34ch from 768px).
- Right: the card.
- Below 900px the frame is one column (text, then card) with 28px/20px padding and 28px gap. From 900px it is two columns (1.1fr / 1fr), 48px gap, 64px/48px padding, content vertically centred.

### 3. Card (`AuthCard`)

- `surface` background, 1px `border`, 8px radius, `shadow-card`, full width up to 460px, centred in its column, 20px gap on mobile and 24px from 768px. Padding 24px/20px on mobile and 32px from 768px.
- `h2` heading (Fraunces 700; 26px mobile, 28px desktop) names the section (`aria-labelledby`).
- At the bottom, a divider and a centred line in `text-muted` with a bold link, 16px of space above the divider: "New to Wontid? Create an account" (sign in) and "Already have an account? Sign in" (sign up).

### 4. Sign in (`/sign-in`)

- Eyebrow "Welcome back", title "Good to see you again.", lede "Sign in to pick up your saved pieces, offers and listings.", card heading "Sign in".
- Fields: "Email" (type email, `autocomplete="email"`, placeholder "you@example.com") and "Password" (placeholder "Your password", `autocomplete="current-password"`), with a "Forgot password?" link (14px, bold, `#`) on the right of the password label.
- A full-width primary button "Sign in" with 8px extra space above. It does nothing yet.

### 5. Sign up (`/sign-up`)

- Eyebrow "Join Wontid", title "Start your second-hand wardrobe.", lede "Create an account with your email to buy, sell and save pre-loved pieces.", card heading "Create your account".
- Fields: "Email" (as above) and "Password" (placeholder "Create a password", `autocomplete="new-password"`) with the hint "Use at least 8 characters." linked through `aria-describedby`.
- A full-width primary button "Create account". It does nothing yet.
- Under the button: "We'll email you a 6-digit code to confirm your address. By continuing, you agree to our Terms and Privacy Policy." (14px, `text-muted`, Terms and Privacy are links to `#`.)

### 6. Password field (`PasswordInput`)

- Wraps the shared `Input`, with a 44px square button inside its right edge (input gets extra right padding).
- The button has `aria-label` "Show password" or "Hide password" and `aria-pressed`. Pressing it switches the field between `password` and `text`. The eye icons are inline SVGs from the design, `aria-hidden`.
- This is a Client Component. Nothing else in the new pages is.

## Rules to follow

- All rules in `docs/` apply: theme tokens and no arbitrary colour values, no inline `style` props, named exports except route files, props types above components, Prettier sorts classes, Server Components by default, tests query by role or label.
- Reuse `Button` and `Input` from `components/ui/`. Do not add dependencies.
- Use responsive classes only. No JavaScript to switch layouts.
- Read the relevant guide in `node_modules/next/dist/docs/` before writing code.
- Forms are plain `<form noValidate>` with no action, so nothing is submitted. The buttons are `type="button"`.

## Success criteria

1. `/sign-in` and `/sign-up` match the design at 1280px and 390px (frame, text block, card, fields, button, links) within a few pixels, apart from the header and footer, which are the site's.
2. The header "Sign in" link opens `/sign-in`. The card link opens `/sign-up`, and back.
3. The password button toggles visibility and its label.
4. No horizontal scroll at 360px, 390px, and 430px.
5. No arbitrary colour values and no inline styles. Each arbitrary size has a short comment.
6. Tests cover the password toggle and both pages (headings, labelled fields, button, cross links, hint and terms links).
7. `npm run typecheck`, `lint`, `format:check`, `test`, and `build` pass.
8. `docs/project-progress.md` has an entry naming `specs/09-auth-screens`.

## Decisions

1. **Header and footer:** the pages reuse the site's header (with category bar) and footer, not the design's slim ones. Side effect: the header's "Browse" link is still marked as the current page on these pages.
2. **Password toggle:** included, as a small Client Component.
3. **Out of scope:** Verify screens and the error alert.

## Open questions

None.
