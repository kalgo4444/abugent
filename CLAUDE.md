# CLAUDE.md

## Development
Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read. Use on any coding task (writing, fixing, refactoring, reviewing, choosing dependencies)

## Code style
- TypeScript by default, with strict types. Never use `any`.
- Small, readable functions. Clear names over comments.
- Keep dependencies minimal. Ask before adding a new package.
- Handle errors and loading states in UI and API code.

## Workflow
- Read the relevant files before changing anything.
- Make small, focused changes.
- Run lint, type check, and tests (if they exist) after changes.
- Never commit secrets (`.env`, keys, tokens).
- Don't commit or push unless I ask.
- Commit messages: short, imperative (e.g. `fix: handle empty user list`).

## When done
- Say what changed and where, in a few lines.
- Mention anything I need to do manually (env vars, migrations, restarts).