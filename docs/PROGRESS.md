# Progress

One entry per session, newest first. Each entry follows `BUILD_GUIDE.md` 9.4. The "Next" of the newest entry is where the following session starts.

## 2026-12-04 (later): clickable demo, database paused

Branch `demo/clickable-prototype`, on top of `m0/foundation`.

**Change of direction from the human:** AIDEA is to be one platform with Hotel, Restaurant and Cafe as parts that share a database. The platform domain model is being built separately, so the database is not used here for now. What is wanted now is a page on localhost with working buttons.

### Done

- `/demo` with five screens on made-up, in-memory data: dashboard, inventory (receive, issue, low-stock filter, movement log), procurement (suggest from low stock, approve, reject, order, receive into stock), housekeeping (pick a room, consumption pre-filled from the standard, complete, inspect, variance table), maintenance (report a fault, advance the work order). Croatian and English. A product strip shows Hotel active with Restaurant and Cafe as placeholders.
- The sign-in screen has an "Otvori demo" button.
- `pnpm verify` and CI no longer include the database tests.

### Not done

- Nothing is saved. Reloading the page restores the starting data.
- The demo state lives in `apps/web/src/demo` and is not the domain model. It should be replaced, not extended, when the platform model exists.
- M1 (tenancy, RLS, audit) is on hold until the shared platform model is available.

### Evidence

| Command           | Result                                      |
| ----------------- | ------------------------------------------- |
| `pnpm verify`     | see the final report of the session         |
| `pnpm test`       | 35 passed (14 new tests for the demo state) |
| `playwright test` | 22 passed: 11 tests on desktop and phone    |

### Questions

1. Where is the platform domain model being built, and when can this repository read it? M1 depends on it.
2. Should this repository become the platform monorepo (Hotel, Restaurant, Cafe as apps over shared packages), or stay Hotel-only and consume the platform as a dependency?

### Next

Review the demo with the human and collect what should change. Then, once the platform model exists, re-plan M1 against it.

## 2026-12-04: M0 Foundation

Branch `m0/foundation`, branched from `main`. No remote, so nothing is pushed and no pull request exists.

### Done

By M0 acceptance criterion:

| Criterion                                                 | State                                                                                                                                                                                                                                                                                      |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A fresh clone reaches a running app using only the README | **Shown** for the path without Docker: clone into an empty directory, `pnpm install --frozen-lockfile`, `pnpm dev`; `/sign-in` answers 200 in Croatian and `/api/health` answers 200 with `"database":"not_configured"`. The `pnpm db:start` step was not run (no Docker on this machine). |
| `pnpm verify` is green locally                            | **Not met.** Format, lint, typecheck, boundary check and 21 unit tests pass. The last step, the database tests, fails because no local database is running.                                                                                                                                |
| `pnpm verify` is green in CI                              | **Not shown.** The workflow exists; there is no remote to run it on.                                                                                                                                                                                                                       |
| A deliberately introduced type error makes it fail        | **Shown.** `pnpm verify` exits 1 at typecheck with `TS2322`.                                                                                                                                                                                                                               |
| The humans have read the ADRs and the discovery kit       | Open.                                                                                                                                                                                                                                                                                      |

Built: monorepo (D2); strict TypeScript; ESLint with the boundary, i18n and accessibility rules; Prettier; Vitest unit and database projects; Playwright on desktop and phone viewports; `scripts/check-boundaries.ts`; the web app shell (sign-in screen, language switch, health endpoint, error, not-found and loading states); the worker lifecycle skeleton; the Kysely client and database-test setup; local Supabase config; the CI workflow; `CLAUDE.md`, four path-scoped rule files, the `.env` deny rules, the migration guard hook, the Stop typecheck hook, the reviewer subagent; the docs skeleton; ADRs 0001 to 0013; `FEATURE_CLASSIFICATION.md` (604 rows, all `UNKNOWN`); `OPEN_QUESTIONS.md` (Q1 to Q17, A1 to A10, H1 to H4); the discovery kit.

### Not done

- **Database tests have never run.** `packages/db/src/client.db.test.ts` (ping, Postgres version, numeric-as-string) is written but unproven. Needs Docker (H2).
- **CI has never run.** `.github/workflows/ci.yml` is unproven, including the `supabase start --exclude ...` step. Needs a GitHub remote (H3).
- **The Claude Code deny rules and hooks are not confirmed inside a live session.** The two hook scripts were run by hand with sample input and behave as intended. Check `/permissions` and `/hooks` in the next session.
- `pnpm db:seed` exits 1 by design until M1 creates something to seed.

### Evidence

Commands run in this session and what they returned:

| Command                                                                                         | Result                                                                                        |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `pnpm format:check`                                                                             | pass                                                                                          |
| `pnpm lint`                                                                                     | pass, 0 warnings                                                                              |
| `pnpm typecheck`                                                                                | pass, root and 6 workspace projects                                                           |
| `pnpm check:boundaries`                                                                         | "Module boundaries hold across 6 packages."                                                   |
| `pnpm test`                                                                                     | 5 files, 21 tests passed                                                                      |
| `pnpm test:db`                                                                                  | **failed**: "Database tests need a local Postgres at 127.0.0.1:54322, and it did not answer." |
| `pnpm verify`                                                                                   | **exit 1**, at the `test:db` step only                                                        |
| `pnpm build`                                                                                    | pass; routes `/`, `/_not-found`, `/api/health`, `/sign-in`                                    |
| `playwright test` (against the production build)                                                | 10 passed: 5 tests on desktop, 5 on phone                                                     |
| `/api/health` with `DATABASE_URL` set and nothing listening                                     | HTTP 503, `"status":"degraded"`, `"database":"unreachable"`                                   |
| Type error in `locales.ts`, then `pnpm verify`                                                  | exit 1, `error TS2322: Type '"de"' is not assignable to type '"hr" \| "en"'`                  |
| `import "@aidea/hotel"` in Core, then `pnpm lint` and `pnpm check:boundaries`                   | both exit 1                                                                                   |
| String literal in a component, then `pnpm lint`                                                 | exit 1, `react/jsx-no-literals`                                                               |
| Key added to `hr.json` only, then `pnpm test`                                                   | exit 1, catalogue parity test                                                                 |
| Migration guard hook, six cases in a throwaway repository                                       | blocks committed and staged migrations, allows new and untracked ones and unrelated files     |
| Fresh clone: install, format, lint, typecheck, boundaries, unit tests, `pnpm dev`, worker start | all pass; worker logs `worker.started`                                                        |

### Decisions and assumptions

Logged in `DECISIONS.md` ("Session decisions" and "Runtime dependencies"). The ones a human should look at first:

- TypeScript is pinned to 6.0 and ESLint to 9 because the lint plugins do not support the newest majors yet.
- The UI locale is a cookie, not part of the URL.
- The M0 sign-in screen has no authentication behind it.
- The migration guard allows correcting a migration that is not yet staged or committed.
- 101 of the 604 phase assignments in `FEATURE_CLASSIFICATION.md` are marked "Inferred" because the guide does not name the bullet.

### Questions for the humans

All in `OPEN_QUESTIONS.md`. Most blocking first:

1. **H2.** Install Docker (or choose a disposable remote Supabase project) so the database tests can run. M1 cannot be verified without it.
2. **H3.** Create the GitHub remote so CI runs and slices can go through pull requests.
3. **H1.** Confirm or change the ⚑ decisions D1, D7, D8, D9, D10, D11.
4. Where will the web app and the worker be hosted? It decides how the direct Postgres connection is pooled (D4, D6) and where the long-running worker runs (D8).
5. `FEATURE_CLASSIFICATION.md` row `5.3-06` (lost-and-found guest contact) conflicts with the guest-data minimum in guide 4.5. Decide before M6.
6. Should the discovery questions be translated to Croatian for the interviews?

### Next

1. Humans: H2 and H3. Then run `pnpm db:start`, `pnpm verify` and push the branch; M0 closes when both are green and the ADRs and discovery kit are read.
2. Start M1, slice 1 (tenancy schema, request context and transaction wrapper, uniform RLS policy, RLS coverage test) with the "Start a slice" prompt from guide section 12. The plan goes to `docs/plans/M1-tenancy.md` and waits for approval, because it touches schema and permissions.
