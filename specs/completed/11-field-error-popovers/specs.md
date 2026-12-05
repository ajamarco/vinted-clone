# Spec 11: Field error popovers on the auth forms

## Goal

On `/sign-up` and `/sign-in`, show field validation errors as a small balloon (a popover) that points at the field with the error, instead of a line of text under the field. The balloon stays until the user starts typing in that field, and it appears and disappears with a very short animation.

Today `FieldError` renders a `<p>` below the input. When it appears, the form grows, and the password hint, the other field, the submit button, and the legal text all shift down. A balloon floats over the page, so nothing moves.

## Depends on

- Spec 09: `AuthCard`, `EmailField`, `PasswordInput`.
- Spec 10: field errors from the Server Actions (`state.errors.email`, `state.errors.password`), `FieldError`, the `error` prop on `EmailField` and `PasswordInput`.

## Decisions

Taken from the request and the user's reference image (a grey balloon above the Email field with an arrow pointing down at it, and another above Password).

1. **The balloon sits above the input**, over the label's row, with a small arrow on its bottom edge pointing down at the input. It is never placed over the field below, so it hides no other field.
2. **No layout shift.** The balloon is taken out of the normal flow (absolutely positioned), so showing or hiding it changes the position of nothing else.
3. **It hides when the user starts typing in that field.** There is no timer. Each field hides its own balloon. It shows again on the next submit. (The first draft hid it after 2 seconds. The user changed this after seeing it.)
4. **Field errors only.** The form-level `message` (the `AuthAlert`) is not a field error and stays as it is.
5. **Same messages.** Only how they are shown changes. The text, and when it appears, come from spec 10 and are not touched.
6. **The reference image is a layout sketch.** Copy its shape and position, not its grey colour. The colours use existing tokens (requirement 3).
7. **No design in the canvas.** The Wontid design has no balloon (the user confirmed), so the image is the design.

## Scope

In scope:

- A new popover component for field errors, replacing the inline text in `FieldError`.
- Using it in `EmailField` and `PasswordInput` (so sign-in and sign-up both get it).
- Hiding the balloon when the user types, a very short show and hide animation, and keeping the message available to screen readers after it hides.
- Keeping the accessibility wiring (`aria-invalid`, `aria-describedby`).
- Moving keyboard focus to the first invalid field after a failed submit.
- Tests.

Out of scope:

- The `AuthAlert` (form-level message).
- Changing error text, validation rules, or Server Actions.
- Client-side validation while typing. Errors still come back from the server on submit.
- Using popovers anywhere outside the auth forms.
- Fixing anything outside this spec that looks wrong. Note it under "Known gaps / next steps" instead.

## Requirements

### 1. Behaviour

- When a submit returns an error for a field, the balloon appears above that input, with its arrow pointing down at the input. When there is no error, there is no balloon.
- It does not change the height of the field wrapper or the position of any element. Check this: the sign-up submit button must be at the same position with and without errors.
- The balloon stays on screen until the user types in that field (any change to its value). Then it fades out. Each field has its own state.
- If the user submits again and the same error comes back, the balloon shows again. This must work even when the message text is the same, so the state is reset by the action state object, which is new on every submit.
- If the field is valid on the next submit, the new state has no error for it and no balloon shows.
- Both sign-up errors can show at once, each above its own field, as in the reference image. They must not overlap. Check this at 390px.
- After the balloon hides, the input stays marked invalid (`aria-invalid`, and the invalid border the `Input` already shows), so the user still sees which field failed. It stays invalid until the next submit returns a new state.
- When a submit fails validation, move focus to the first field that has an error (email before password). Keep this small and do not add a dependency.
- Animation: a very short one (150ms). The balloon rises about 4px while fading in, and fades while dropping about 4px on hide. It is skipped when the user prefers reduced motion (the balloon just appears and disappears). The keyframes live in `app/globals.css` with the theme, as `--animate-field-error-in`.

### 2. Accessibility

- Keep `aria-invalid` on the input and `aria-describedby` pointing at the balloon's `id`, so screen readers read the message when the field is focused. On sign-up the password field's `aria-describedby` still points at both the hint and the error.
- The message must not vanish for assistive technology when the balloon hides. The balloon element stays in the DOM with the same `id`, and when it hides it fades to zero opacity with `pointer-events-none` instead of being removed. So `aria-describedby` keeps working after it hides.
- The balloon is part of the DOM next to the input (not in a portal), so the reading order stays natural.
- Do not rely on colour alone: the message is text, and the input also gets the invalid border. Keep contrast at 4.5:1 or better between the text and the balloon background (see requirement 3).
- The message must be announced once when it appears. Add `role="alert"` to the balloon only if testing shows `aria-describedby` plus the focus move is not enough, and note the result in the tracker.
- The balloon is not clickable and takes no focus. It has no close button.
- A balloon that disappears on its own can be missed by some users. The user accepts this. The persistent invalid border and the focus move are the fallback.

### 3. Look

Match the reference image: a rectangular balloon with a small downward arrow on its bottom edge, sitting just above the input and starting a little to the right of the label. The arrow points at the input, as in the image. The text is one short line.

Colours use tokens already in `app/globals.css`. No new colours, no arbitrary values:

- Background `bg-surface` (`#fbf7ef`), the same as the cards.
- Border `border-error` (`#a8432f`), the same as the invalid input border.
- Text `text-error` on `bg-surface`. This should be about 6:1, which passes. Measure it before finishing. If it is under 4.5:1, use `text-text` instead.
- Corners `rounded-md`, shadow `shadow-card`, text `text-sm`.
- The arrow is a small square rotated 45 degrees (`size-2.5`, `rotate-45`) centred on the bottom edge, with the balloon's background and a border on its two outer sides only (`border-r`, `border-b`), so it looks joined to the balloon. It is `aria-hidden`.
- The balloon is as wide as its text, up to the width of the field. Long text wraps. The page never scrolls sideways at 360px, 390px, and 430px.
- Stacking: the balloon is above the label and the input (`z-10`).
- If the arrow position looks wrong on a narrow screen, adjust the left offset and tell the user.

The user approves the look from a screenshot before the spec is closed.

### 4. Components

- `FieldError` is replaced by the popover. Pick one name that describes it: `FieldErrorPopover`. Remove the old component and its unused code. Do not leave both.
- Positioning: the box that contains the input gets `relative`, and the balloon is `absolute` and `bottom-full` with a small gap, so it rises over the label row. In `EmailField` the input has no box of its own, so wrap the input in a `relative` div. The balloon must be positioned from the input, not from the whole field wrapper, which also holds the label. `PasswordInput` already has a `relative` div around the input, so put the balloon in it and keep it clear of the show/hide button.
- Removing the inline error from the flow must not change the spacing between the label, the input, the hint, and the next field. Compare the fields with and without errors.
- The balloon needs no state: `FieldErrorPopover` takes an `isVisible` prop. The state that hides it when the user types lives in the field components, through a small hook (`useDismissibleFieldError`), so `EmailField` becomes a Client Component like `PasswordInput`. The focus move belongs in the two forms, which are already Client Components.
- Types stay in the component files. Do not add types to `types/auth.ts` unless two files need them.

### 5. Tests

Next to the code, with React Testing Library, querying by role, label, or text.

- The popover shows the message and has the `id` the input points to.
- Typing in a field hides its balloon, but the message stays in the DOM and the input is still `aria-invalid` with `aria-describedby` pointing at it.
- A new submit with the same message shows the balloon again.
- A new error state (even with the same message) shows the balloon again.
- `EmailField` and `PasswordInput`: with `error`, the input is `aria-invalid` and `aria-describedby` includes the popover's `id`. Without `error`, there is no popover.
- `SignUpForm`: a failed submit shows the popover for the failing field and moves focus to it. With two errors, focus goes to email.
- Sign-in and sign-up page tests keep passing, with updated expectations only where the markup changed.
- jsdom has no layout, so "no layout shift" and the arrow position are checked by eye in the browser (see the plan), not in a unit test. Do not write a test that pretends to check them.

## Implementation plan

Do these in order. Run the checks after each step that changes code.

1. **Read first.** All of `docs/`, `docs/project-progress.md`, and the files this spec names. Read the Next.js guide for forms in `node_modules/next/dist/docs/` if the focus move touches `useActionState` behaviour.
2. **Popover component (test first).** Write the tests from requirement 5, then the component.
3. **Wire the fields.** Use it in `EmailField` and `PasswordInput`. Remove the old `FieldError`.
4. **Focus move.** Add it to `SignUpForm` and `SignInForm`, with a test.
5. **Check in the browser** (Edge, as in earlier specs), at 1280px and in a 390px iframe:
   - Submit an empty sign-up form and an invalid email. The balloons show above their fields with the arrow pointing down, and the submit button, hint, and legal text do not move.
   - Both errors at once: no overlap.
   - Typing in a field hides only that field's balloon, and the input keeps its red border.
   - Submit again: they show again.
   - Tab through the form. Focus lands on the first invalid field after a failed submit.
   - Zoom to 200%: the message is still readable and not cut off.
   - Take screenshots and ask the user to approve the look. Do not move the spec to `completed/` before they accept it.
6. **Final checks and tracker.** `npm run typecheck`, `lint`, `format:check`, `test`, `build`. Add the tracker entry, and say in it where the duration is changed. Move `specs/11-field-error-popovers` into `specs/completed/` only after the user accepts it.

## Rules to follow

- All rules in `docs/` apply: arrow functions assigned to `const`, named exports, `type` over `interface`, `import type`, explicit return types on exported functions, no `any`, no `!`, no `console.log`, no commented-out code, props types above components, PascalCase component files, tests next to the code.
- Tailwind v4 with the theme tokens in `app/globals.css`. Let Prettier sort the classes.
- Do not add dependencies. In particular, do not add a popover or tooltip library: this balloon is attached to one field, so a positioned element is enough. If a shadcn popover looks necessary, ask first.
- Do not use `useEffect` to derive state. The only effect allowed here is the focus move, because it talks to the DOM. Add no others.

## Success criteria

1. A field error on `/sign-up` or `/sign-in` shows as a balloon above the field, with an arrow pointing down at it, like the reference image.
2. Showing or hiding the balloon moves nothing: the submit button, the hint, and the other field stay where they are.
3. The balloon stays until the user types in that field, then fades out. It shows again on the next submit. A very short animation is used to show and hide it.
4. After it hides, the input still looks invalid, and screen readers still get the message through `aria-describedby`.
5. Two errors at once do not overlap, on desktop and at 390px, with no sideways scroll at 360px, 390px, and 430px.
6. Focus moves to the first invalid field after a failed submit.
7. The text of every message is unchanged, and the `AuthAlert` is unchanged.
8. The balloon uses only existing colour tokens, with text contrast of 4.5:1 or better.
9. No new dependency, and the old inline `FieldError` is gone.
10. Tests cover the popover (including hiding on typing), both field components, and the focus move. `npm run typecheck`, `lint`, `format:check`, `test`, and `build` pass.
11. `docs/project-progress.md` has an entry naming `specs/11-field-error-popovers`.

## Open questions

None at the moment. The first draft's three questions are answered: the balloon hides when the user starts typing, the balloon sits above the field instead of covering the one below, and there is no design in the canvas, so the reference image is used.
