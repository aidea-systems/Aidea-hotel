# Decisions

The running log. Architecture decisions that deserve their reasoning written out get an ADR in `adr/`; everything else is one row here. Newest at the bottom of each table.

"Agreed by" is a human's name once a human has agreed. "Proposed" means Claude Code decided under guide 9.5 ("decide, note it, carry on") and a human has not yet reviewed it.

## Architecture decisions (build guide section 3)

D1 to D13 are given by the build guide. Each has an ADR: see [adr/README.md](adr/README.md). The ⚑ decisions (D1, D7, D8, D9, D10, D11) still need a human's confirmation; the question is logged in `OPEN_QUESTIONS.md`.

## Session decisions

| Date       | Decision                                                                                                                                             | Reason                                                                                                                                                  | Agreed by                         |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| 2026-12-04 | M0 started without the kickoff question round from guide section 12. The ⚑ decisions are treated as given.                                           | The human's instruction for the session was to break the guide into steps and start.                                                                    | Human, in session                 |
| 2026-12-04 | TypeScript pinned to 6.0.x, not 7.0 (`latest`).                                                                                                      | typescript-eslint 8.74 supports TypeScript `<6.1.0`. Type-aware lint is worth more than the newest compiler. Revisit when typescript-eslint supports 7. | Proposed                          |
| 2026-12-04 | ESLint pinned to 9.x, not 10.                                                                                                                        | `eslint-plugin-react` and `eslint-plugin-jsx-a11y` do not yet declare ESLint 10 support, and we need both (no string literals in components; WCAG AA).  | Proposed                          |
| 2026-12-04 | Workspace packages export TypeScript source; no per-package build.                                                                                   | One compiler pass per app, no stale build output, simple imports. Next.js compiles them (`transpilePackages`), the worker runs through `tsx`.           | Proposed                          |
| 2026-12-04 | The UI locale is not part of the URL. It is a cookie before sign-in and the user's profile setting after (M1).                                       | Staff share devices and the language is per user (guide section 8). Internal app, so no SEO need for `/hr/...`.                                         | Proposed                          |
| 2026-12-04 | Database tests fail when the local database is not running. They are not skipped.                                                                    | A skipped database suite would report green without proving anything (guide section 10).                                                                | Proposed                          |
| 2026-12-04 | Database tests refuse a non-local host.                                                                                                              | Test runs reset and rewrite data; a stray connection string must never reach staging or production.                                                     | Proposed                          |
| 2026-12-04 | The migration guard blocks edits to migrations git tracks (committed or staged). A migration that is new in the working tree can still be corrected. | "Never edit a migration that has been applied" has to leave room to fix a migration while it is being written.                                          | Proposed                          |
| 2026-12-04 | The M0 sign-in screen is a form with a disabled submit and a notice. No authentication code.                                                         | Sign-in, MFA and sessions are M1. Building them now would be work from a later milestone.                                                               | Proposed                          |
| 2026-12-04 | Supabase CLI is a dev dependency (`pnpm supabase`), not a global install.                                                                            | Same CLI version for every developer and CI.                                                                                                            | Proposed                          |

## Runtime dependencies (decision D13: one line of justification each)

| Date       | Package                   | Where       | Why                                                                                                                                                      |
| ---------- | ------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-04 | `next` 16.5               | apps/web    | The web framework (D1).                                                                                                                                  |
| 2026-12-04 | `react`, `react-dom` 19.3 | apps/web    | Required by Next.js.                                                                                                                                     |
| 2026-12-04 | `next-intl` 4.16          | apps/web    | Croatian and English from the first screen (D12): typed message keys, locale-aware date, number and currency formatting in server and client components. |
| 2026-12-04 | `kysely` 0.29             | packages/db | The typed query builder named in D4.                                                                                                                     |
| 2026-12-04 | `pg` 8.23                 | packages/db | Direct Postgres connection with real transactions (D4).                                                                                                  |
| 2026-12-04 | `tsx` 4.23                | apps/worker | Runs the worker's TypeScript without a build step. Replace with a compiled build if start-up time or memory matters in production.                       |

Development-only tooling (not runtime): TypeScript, ESLint with typescript-eslint, react, react-hooks, jsx-a11y and Next plugins, Prettier, Vitest, Playwright, Tailwind CSS 4, Supabase CLI, kysely-codegen.
