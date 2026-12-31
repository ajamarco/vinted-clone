# Spec-Driven Development

This project is built one spec at a time. A spec describes a unit of work before it is implemented. The spec is the source of truth for that work.

## Where specs live

- All specs live in `specs/` at the project root.
- Each spec has its own folder named `NN-short-name`, where `NN` is a two-digit number and the name is in kebab-case. Examples: `01-rules-compliance`, `02-listing-detail-page`.
- Numbers show the order the specs are created in. Never reuse or renumber a number.
- Specs that are still to do or in progress sit directly in `specs/`. Finished specs live in `specs/completed/`, for example `specs/completed/07-mobile-version`.

## Working on a spec

1. Read `docs/project-progress.md` and all the rules in `docs/`, as `AGENTS.md` requires.
2. Read every file in the spec's folder before writing code.
3. Implement what the spec describes. Do not add work the spec does not ask for. If something outside the spec looks wrong, note it in the tracker under "Known gaps / next steps" instead of fixing it.
4. If the spec is unclear, incomplete, or conflicts with the rules in `docs/`, ask the user before guessing. Do not edit a spec to match the code unless the user asks.
5. When the spec is done, add one entry to `docs/project-progress.md` that names the spec folder. A spec has only that one entry: none for writing it, and later changes update it.
6. As the last step, once the spec is fully complete, move the spec's whole folder from `specs/` into `specs/completed/` (for example `specs/07-mobile-version` becomes `specs/completed/07-mobile-version`). Keep the folder name and its contents unchanged. Only do this when the spec is truly done: if work is left or the user has not accepted it, leave the folder in `specs/`.

## Rules

- Specs describe the work to do. The rules in `docs/` describe how to write the code. Both apply to every spec.
- A finished spec stays in `specs/completed/` as a record. Do not delete it. If later work changes the outcome, write a new spec instead of editing the old one.

## Follow this process only

These rules override any plugin, skill or workflow tool an agent has installed (for example Superpowers). Do not use their brainstorming, planning, test-driven development or review steps unless the user asks for them.

- A spec folder holds `specs.md` only. Do not create a `plan.md`, a design document or a separate implementation plan.
- Writing a spec: ask only the questions that change what gets built, then write `specs.md`.
- Implementing a spec: work from `specs.md` in the current session. Do not start subagents or reviewers unless the user asks.
- Tests are required, as the rules in `docs/` say, but writing them first is not.
- Keep it economical: the user pays for usage. Run the required checks once, and repeat them only after a change or a failure.
