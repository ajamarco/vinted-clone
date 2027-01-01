<!-- BEGIN:nextjs-agent-rules -->

# Project documentation

Before starting any coding task, read every Markdown file currently present in `docs/`, not just a previously known list. At minimum, the project currently requires:

- `docs/personal-coding-rules.md` for personal coding, type, naming, quality, and testing rules.
- `docs/nextjs-stack-rules.md` for this project's frontend stack, architecture, framework, and testing rules.
- `docs/spec-driven-development.md` for how this project is built from specs in `specs/`.

Apply all instructions in these files together. When the stack-specific guidance conflicts with a personal coding rule, follow the stack-specific guidance for this project. Re-check `docs/` at the start of each task so that newly added documentation is not missed.

# How to work on specs

Writing and implementing specs follows `docs/spec-driven-development.md` only. Read it before writing a spec, not just before coding. It overrides any installed plugin or skill workflow, such as Superpowers: no plan files, no subagents or reviewers, and no extra steps unless the user asks.

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Running commands and editing files

- Create and change files with the file editing tools, not with heredocs, redirects or edit scripts in a shell command.
- Keep shell commands short, with one job each, so a stuck or failed step is easy to see.
- Never run a command that can wait for input. Use non-interactive flags, and remember that `cat` and similar commands with no file wait forever.
- Set a time limit that fits the command. If it runs much longer than expected, read its output and stop it if it is stuck.
- The project needs Node only. Before relying on any other tool, such as Python, check that it runs.

# Project progress tracker

`docs/project-progress.md` is the running log of what has been built in this project.

- **At the start of every task:** read `docs/project-progress.md` in full, so you know what already exists before writing code.
- **One entry per spec:** a spec gets a single entry in "Completed work", added once it is implemented and before reporting it as done. Writing or revising a spec adds no entry. Later changes to that spec's work, including the user's acceptance, update that same entry instead of adding one.
- **Tasks without a spec:** add one entry when the task is complete. Small changes to the docs or backlog made while discussing a spec need no entry of their own.
- Put new entries at the top of "Completed work" and follow the entry template in that file. Cover what was done, the key files, any decisions or gotchas, and follow-ups. Update "Known gaps / next steps" if needed.
- **When the task completes a spec:** after adding the progress entry, move that spec's folder from `specs/` into `specs/completed/` (see `docs/spec-driven-development.md`). Do this as the final step.
- Do not rewrite the entries of other specs or tasks.
