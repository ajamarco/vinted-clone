# Backlog

Small items that are not blockers and can be done later. They are not part of a spec. When one is done, remove it from this list and mention it in the entry in `docs/project-progress.md`.

## How to use this file

- Add an item when work is deferred on purpose, with enough detail to pick it up later.
- Keep each item short: what to do, where it came from, and why it was deferred.

## Items

### Check the sign-in and sign-up pages at 390px

- **What:** Compare `/sign-in` and `/sign-up` with the mobile design (`SignInMobile.dc.html` and `SignUpMobile.dc.html` in the design canvas, <https://claude.ai/artifact/GQVXfMzhkKkRdJoza6rodK>) at 390px wide. Check the frame, text block, card, fields, and buttons, and that there is no horizontal scroll at 360px, 390px, and 430px.
- **From:** `specs/09-auth-screens`. Only 1280px was compared by eye.
- **Why deferred:** Headless Edge has a minimum window width, so 390px could not be rendered. Load the page in a 390px iframe (as spec 07 did), or use the browser's phone-width dev tools. It is not a blocker.
