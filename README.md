# AIDEA Hotel OS

An operations and cost-control layer for hotels. It sits beside the hotel's property-management system and covers stock, room consumables, purchasing, maintenance, housekeeping coordination and cost reporting.

- What the product may contain: [docs/PRD.md](docs/PRD.md)
- What is being built now, and under which rules: [docs/BUILD_GUIDE.md](docs/BUILD_GUIDE.md)
- Where the work stands: [docs/PROGRESS.md](docs/PROGRESS.md) and [docs/ROADMAP.md](docs/ROADMAP.md)

## Prerequisites

| Tool                                    | Version                                         | Needed for                                                      |
| --------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------- |
| Node.js                                 | 24 or newer                                     | everything                                                      |
| pnpm                                    | 10 (`corepack enable` picks the pinned version) | everything                                                      |
| Docker Desktop or another Docker engine | current                                         | the local database (`pnpm db:*`, `pnpm test:db`, `pnpm verify`) |

The web app starts without Docker. The database, the database tests and therefore the full `pnpm verify` need it.

## From a fresh clone to a running app

```sh
pnpm install
cp .env.example apps/web/.env.local
pnpm db:start        # needs Docker; first run downloads images
pnpm dev
```

Open http://localhost:3000 and press **Otvori demo** for the clickable demo (made-up data, nothing saved, no database needed). You get the sign-in screen in Croatian with a language switch. http://localhost:3000/api/health reports the app version and whether the database answers.

Without Docker, skip `pnpm db:start` and clear `DATABASE_URL` in `apps/web/.env.local`. The app runs, and the health endpoint reports the database as `not_configured`.

## Checks

```sh
pnpm verify          # format, lint, typecheck, module boundaries, unit tests, database tests
pnpm e2e             # builds the app, then runs Playwright against it
```

First Playwright run on a machine: `pnpm exec playwright install chromium`.

`pnpm verify` is the command CI runs. CI then runs `pnpm e2e`. The database tests fail when the local database is not running; they are never skipped.

More commands (single test file, migrations, type generation) are in [CLAUDE.md](CLAUDE.md).

## Layout

```
apps/web        Next.js app (back office; phone screens under /m from M6)
apps/worker     background jobs, outbox, integration sync
packages/core   reusable domain logic, shared with other AIDEA products
packages/hotel  hotel-specific domain logic and PMS adapters
packages/db     database client, generated types, test helpers
packages/ui     shared presentational components
supabase/       local Supabase config and SQL migrations
docs/           PRD, build guide, decisions, plans, discovery kit
```

`packages/core` must never import `packages/hotel`. Lint and `pnpm check:boundaries` enforce it.

## Working with Claude Code

The project is set up for one slice of one milestone per session. Paste the prompts from section 12 of the build guide. `CLAUDE.md` is loaded every session; `.claude/rules/` adds rules per area; `.claude/settings.json` blocks reading `.env` files, blocks edits to committed migrations and runs the typecheck before a session ends.
