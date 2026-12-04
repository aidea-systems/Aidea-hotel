# Architecture

How the system is put together today. Kept current: when the code changes shape, this file changes in the same pull request. Rules and reasons live in `BUILD_GUIDE.md` section 4 and in `adr/`; this file describes what exists.

Last updated: 2026-12-04 (end of M0).

## Shape

```mermaid
flowchart TD
  browser["Browser<br/>back office, /m PWA"] -->|HTTP| web["apps/web<br/>Next.js App Router"]
  web -->|commands and queries| core["packages/core"]
  web -->|commands and queries| hotel["packages/hotel"]
  web --> ui["packages/ui"]
  worker["apps/worker<br/>long-running Node process"] --> core
  worker --> hotel
  hotel --> core
  core --> db["packages/db<br/>Kysely + node-postgres"]
  hotel --> db
  db -->|direct connection, transactions| pg[("Postgres<br/>Supabase, EU region")]
  browser -.->|auth session and signed-URL uploads only| supa["Supabase Auth and Storage"]
```

The arrows are the only allowed import directions. `packages/core` never imports `packages/hotel`.

## What exists after M0

| Part             | State                                                                                                                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/web`       | App shell: `/` redirects to `/sign-in`; sign-in screen (form only, sign-in itself is M1); language switch (hr default, en) stored in a cookie; `/api/health`; translated error, not-found and loading states. |
| `apps/worker`    | Lifecycle only: starts, logs a heartbeat as JSON lines, stops cleanly on SIGINT or SIGTERM. No jobs yet (M2).                                                                                                 |
| `packages/core`  | Supported locales; the `getHealth` query.                                                                                                                                                                     |
| `packages/hotel` | Empty. First exports in M3.                                                                                                                                                                                   |
| `packages/db`    | `createDatabase` (Kysely on a `pg` pool), `pingDatabase`, an empty generated `DB` type, the database-test setup.                                                                                              |
| `packages/ui`    | `Button`, `TextField`.                                                                                                                                                                                        |
| `supabase/`      | Generated local config. No migrations yet (M1).                                                                                                                                                               |

## How a request is handled

Today only the health route does real work, and it already follows the pattern every route will follow (decision D3):

1. `apps/web/src/app/api/health/route.ts` builds the dependencies (version, clock, database ping).
2. It calls one query, `getHealth` from `@aidea/core`.
3. It maps the result to HTTP: 200 when `ok`, 503 when `degraded`.

From M1 the first step also authenticates the user and opens the request transaction under the non-owner database role with the tenant context set by `set_config` (decision D6).

## Enforcement that exists

| Rule                                                                                                             | Held by                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Core does not import Hotel; domain packages stay framework-free; packages are imported through their entry point | ESLint `no-restricted-imports` per package, and `scripts/check-boundaries.ts` (also checks `package.json` dependencies and relative imports), itself covered by `scripts/check-boundaries.test.ts` |
| TypeScript strict everywhere                                                                                     | `tsconfig.base.json` (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), `pnpm typecheck`                                                                                        |
| No string literals in components                                                                                 | ESLint `react/jsx-no-literals`                                                                                                                                                                     |
| hr and en catalogues have the same keys, none empty                                                              | `apps/web/src/i18n/messages.test.ts`                                                                                                                                                               |
| Accessibility basics                                                                                             | ESLint `jsx-a11y` strict rules                                                                                                                                                                     |
| Database tests use a real local Postgres and are never skipped                                                   | `packages/db/src/testing/global-setup.ts` fails the run when the database does not answer; a non-local host is refused                                                                             |
| `numeric` values never pass through a float                                                                      | `packages/db/src/client.db.test.ts`                                                                                                                                                                |
| A missing source is reported as missing                                                                          | `getHealth` reports `not_configured`, covered by `get-health.test.ts`                                                                                                                              |
| Committed migrations are not edited                                                                              | `.claude/hooks/guard-migrations.mjs` (Claude Code sessions only; a CI check is due with the first migration in M1)                                                                                 |
| `.env` files are not read by Claude Code                                                                         | `.claude/settings.json` deny rules                                                                                                                                                                 |

Rules from guide section 4 that have no enforcement yet (RLS coverage, cross-tenant access, append-only tables, idempotent replay, audit triggers, permission matrix) arrive with the tables they protect, starting in M1.

## Build and tooling

- pnpm workspace. Workspace packages export TypeScript source (`exports` points at `src/index.ts`); Next.js compiles them through `transpilePackages`, the worker runs through `tsx`. There is no package build step.
- `pnpm verify` runs format check, lint, typecheck, boundary check, unit tests and database tests, in that order. CI runs the same command, then Playwright against the production build (desktop and phone viewports).
- i18n uses next-intl without a locale in the URL. The locale comes from a cookie before sign-in and will come from the user's profile after sign-in (M1).
- Styling is Tailwind CSS 4 with a small token set in `apps/web/src/app/globals.css`.
