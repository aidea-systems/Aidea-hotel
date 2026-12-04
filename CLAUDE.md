# AIDEA Hotel OS

Operations and cost-control layer that sits beside a hotel's PMS: stock, room consumables, purchasing, maintenance, housekeeping coordination, cost reporting. First client runs Oracle OPERA and Leasy. Phase 1 is milestones M0 to M9.

## Start of every session

1. Read `docs/PROGRESS.md` (state and "Next").
2. Read the current milestone block in `docs/BUILD_GUIDE.md` section 7, plus sections 4 and 5. Do not load the whole guide or the whole PRD; read the PRD sections the milestone cites.
3. Check `docs/FEATURE_CLASSIFICATION.md` for anything in the slice marked `EXISTING` or `UNKNOWN` and tell the human before planning around it.
4. Write the plan to `docs/plans/M<n>-<slice>.md`. Wait for approval before code that touches schema, permissions, money or stock logic.

`docs/PRD.md` and `docs/BUILD_GUIDE.md` are read-only. Propose changes; do not make them. On scope and order the guide wins over the PRD. A human in the session wins over both; record it in `docs/DECISIONS.md`.

## Commands

| Task                                    | Command                                             |
| --------------------------------------- | --------------------------------------------------- |
| Install                                 | `pnpm install`                                      |
| Web app (dev)                           | `pnpm dev` (http://localhost:3000)                  |
| Worker (dev)                            | `pnpm dev:worker`                                   |
| Everything CI checks, except Playwright | `pnpm verify`                                       |
| Typecheck / lint / format               | `pnpm typecheck` / `pnpm lint` / `pnpm format`      |
| Unit tests                              | `pnpm test`                                         |
| One test file                           | `pnpm vitest run path/to/file.test.ts`              |
| Database tests (needs local DB)         | `pnpm test:db`                                      |
| End-to-end (builds first)               | `pnpm e2e`                                          |
| Module-boundary check                   | `pnpm check:boundaries`                             |
| Local database up / down / status       | `pnpm db:start` / `pnpm db:stop` / `pnpm db:status` |
| New migration                           | `pnpm db:new <name>`                                |
| Apply pending migrations                | `pnpm db:migrate`                                   |
| Reset database (wipe, migrate, seed)    | `pnpm db:reset`                                     |
| Seed demo data                          | `pnpm db:seed`                                      |
| Generate DB types                       | `pnpm db:types`                                     |

The database is not used for now (see `docs/DECISIONS.md`, 2026-12-04): the shared AIDEA platform model is being built separately. `pnpm verify` does not run database tests. `/demo` is a clickable prototype on in-memory data in `apps/web/src/demo`; it is not the domain model.

## Package map

| Path             | What                                                                                                                                                                              | May import                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `packages/core`  | Reusable domain: identity, tenancy, permissions, catalogue, inventory, procurement, assets, finance, notifications, integrations, reporting. Framework-free commands and queries. | `@aidea/db`                |
| `packages/hotel` | Everything that knows rooms, stays, housekeeping, the PMS. Framework-free.                                                                                                        | `@aidea/core`, `@aidea/db` |
| `packages/db`    | Kysely on a direct Postgres connection, generated types, test helpers.                                                                                                            | nothing internal           |
| `packages/ui`    | Presentational React components. Text arrives via props.                                                                                                                          | nothing internal           |
| `apps/web`       | Next.js App Router. Thin server actions and route handlers. `/m` is the phone PWA.                                                                                                | all packages               |
| `apps/worker`    | Long-running Node process: jobs, outbox, sync.                                                                                                                                    | core, hotel, db            |
| `supabase/`      | Config and hand-written SQL migrations.                                                                                                                                           |                            |

## Architecture rules (short form of guide section 4)

- **Core never imports Hotel.** Core has no room, guest, reservation or housekeeping. A room is a core Location with a hotel-side extension. Enforced by lint and `pnpm check:boundaries`.
- Modules talk through exported commands, queries and domain events, never through each other's tables.
- Server actions and route handlers: authenticate, build context, call one command or query, map the result. Nothing else.
- The browser never reads or writes tables. No service-role key on a request path. Request transactions run under a non-owner role without `BYPASSRLS`, with organisation, properties and user set by `set_config(..., true)`.
- Every tenant table has `organization_id NOT NULL` and RLS. Every command and query calls `authorize(ctx, permission, scope)`.
- Money: integer minor units + ISO currency. Unit cost `numeric(18,6)`. Quantity `numeric(18,4)`. No floating point, in SQL or TypeScript.
- Tax rates are data with validity dates. Time is `timestamptz` UTC. Business date comes from the PMS, never the clock.
- IDs are time-ordered UUIDs. External ids live in a mapping table.
- Append-only: stock movements, cost entries, approval decisions, audit log, inbound integration events. Corrections are reversing rows.
- Posting commands take an idempotency key under a unique constraint and lock the balance row.
- Master data is deactivated, never deleted. Transactions are never deleted.
- Audit by database trigger. Domain events through an outbox in the same transaction. Slow or retryable work is a job.
- Guest data: minimum only. No names, contacts, identity documents or payment data.
- UI in Croatian (default) and English. No string literals in components.
- Every rule should be held by a test, a constraint or a lint rule, not by memory.

## Never (guide section 10)

- Invent a vendor's endpoints, payloads or credentials.
- Weaken, skip or delete a failing test, or call work done while a check fails.
- Use the service-role key or bypass RLS on a request path.
- Write to the PMS in Phase 1.
- Store card data or guest identity documents.
- State legal or regulatory compliance in the UI or docs.
- Commit or log secrets.
- Show a fabricated or placeholder number outside the demo tenant.
- Edit a committed migration. Add a new one.
- Hard-code tax rates, currencies or one hotel's values, or put a Croatia-only assumption in Core.
- Build a later-milestone or later-phase feature because you happen to be nearby.

## Stop and ask

A business rule that changes the data model; anything in PRD §30 or guide Appendix A; a change to a decision in guide section 3; a destructive migration; a dependency that costs money, has an unusual licence or moves data outside the EU; any need for real credentials or real hotel data; work from a later milestone; a test you can only pass by weakening it.

Do not stop for naming, file layout or routine library usage. Decide, note it in the plan, carry on.

## Working protocol

- One slice per session: orient, plan, build end to end, verify, record, commit, review (guide 9.1).
- Small conventional commits on a milestone branch (`m<n>/<slice>`). One pull request per slice. Never push to `main`, never force-push.
- A slice is done when its acceptance criteria are demonstrated, `pnpm verify` is green, permissions and audit are covered, hr and en strings exist, docs are updated, and every TODO has an entry in `docs/OPEN_QUESTIONS.md` or `docs/PROGRESS.md`.
- Never report a result you did not produce in this session. Report failures as plainly as successes.
- End each session with the report in guide 9.4: Done, Not done, Evidence, Decisions and assumptions, Questions, Next.
- Before a milestone closes, run the `reviewer` subagent from a session that did not write the code.
- Use current stable library versions and check APIs against installed types or current docs (D13). Record each new runtime dependency in `docs/DECISIONS.md`.

## Where things are

| File                                           | Purpose                                                           |
| ---------------------------------------------- | ----------------------------------------------------------------- |
| `docs/BUILD_GUIDE.md`                          | What to build now, in which order, under which rules              |
| `docs/PRD.md`                                  | Catalogue of what the product may eventually contain              |
| `docs/PROGRESS.md`                             | Per session: done, not done, known issues, next                   |
| `docs/ROADMAP.md`                              | Milestones and slices as checkboxes                               |
| `docs/DECISIONS.md`, `docs/adr/`               | Decisions with date, reason, who agreed                           |
| `docs/OPEN_QUESTIONS.md`                       | Questions for humans and the hotel                                |
| `docs/FEATURE_CLASSIFICATION.md`               | PRD §28 matrix per feature                                        |
| `docs/ARCHITECTURE.md`, `docs/DOMAIN_MODEL.md` | How the system is put together                                    |
| `docs/METRICS.md`                              | Generated from the metric registry (M8)                           |
| `docs/integrations/`                           | One mapping document per external system                          |
| `docs/plans/`, `docs/demo/`                    | Slice plans and demo scripts                                      |
| `docs/discovery/`                              | Interview questions, data requests, baseline sheet                |
| `.claude/rules/`                               | Path-scoped rules: migrations, posting, integrations, UI and i18n |
