# M0 Foundation: plan

Date: 2026-12-04. Milestone block: `BUILD_GUIDE.md` section 7, M0. One slice.

M0 touches no schema, permissions, money or stock logic, so the plan did not wait for approval (guide 9.1 step 2). The human's instruction for the session was to break the guide into steps and start.

## Scope

| Area          | Delivers                                                                                                          |
| ------------- | ----------------------------------------------------------------------------------------------------------------- |
| Repository    | git, `main` with the PRD and guide, branch `m0/foundation`                                                        |
| Monorepo (D2) | `apps/web`, `apps/worker`, `packages/core`, `packages/hotel`, `packages/db`, `packages/ui`, `supabase/`           |
| Tooling       | TypeScript strict, ESLint, Prettier, Vitest (unit and database projects), Playwright, `pnpm verify`               |
| Boundaries    | ESLint restricted imports per package; `scripts/check-boundaries.ts` with its own tests                           |
| App shell     | `/sign-in` (form only), language switch, `/api/health`, error, not-found and loading states, hr and en catalogues |
| Worker        | lifecycle skeleton                                                                                                |
| Database      | Supabase CLI as a dev dependency, generated local config, Kysely client, database-test setup                      |
| CI            | GitHub Actions: install, local database, `pnpm verify`, Playwright                                                |
| Docs          | skeleton per guide 9.2, ADRs D1 to D13, feature classification, open questions, discovery kit                     |
| Claude Code   | `CLAUDE.md`, `.claude/rules/`, deny rule for `.env`, migration guard hook, Stop typecheck hook, reviewer subagent |

Schema changes: none. Commands and queries: `getHealth`. Permissions: none. Events: none.

## Not in scope

Authentication, sessions, MFA, users, tenancy tables, RLS, audit (all M1). Job queue (M2). Any migration.

## Order of work

1. Repository and docs inputs.
2. Check current versions and peer ranges (D13), install tooling.
3. Packages, worker, web app.
4. Lint, boundary check, unit tests, build, Playwright.
5. CI workflow, Claude Code setup (formats checked against current documentation).
6. Docs.
7. Verify, demonstrate the deliberate type error, fresh-clone check, record, commit.

## Assumptions

1. The ⚑ decisions in guide section 3 stand as written until a human says otherwise (`OPEN_QUESTIONS.md` H1).
2. GitHub hosts the repository and runs CI. No remote exists yet (H3).
3. Sign-in in M0 is the screen only. The submit button is disabled and a notice says sign-in is not enabled yet.
4. The locale is not in the URL (see `DECISIONS.md`).
5. Docker will be available on developer machines for the local database (D7). It is not installed on the current machine (H2), so database tests cannot run here yet.
6. Docs are written in English. Acceptance scripts in Croatian are M9. Whether the discovery questions should be translated to Croatian is a question for the humans.

## Acceptance criteria and how each is shown

| Criterion (guide M0 "Done when")                          | Evidence                                                                               |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| A fresh clone reaches a running app using only the README | Clone into an empty directory, follow the README, request `/sign-in` and `/api/health` |
| `pnpm verify` is green locally and in CI                  | Run it locally; CI run on the first pull request                                       |
| A deliberately introduced type error makes it fail        | Introduce one, run `pnpm verify`, see it fail, revert                                  |
| The humans have read the ADRs and the discovery kit       | Human confirmation                                                                     |
