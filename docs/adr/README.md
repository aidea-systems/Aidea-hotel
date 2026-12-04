# Architecture decision records

One record per decision that shapes the system. ADR 0001 to 0013 restate decisions D1 to D13 from `docs/BUILD_GUIDE.md` section 3, with their consequences and how each is enforced.

⚑ marks decisions the humans should confirm before the build depends on them. Until someone confirms, they are treated as given.

| ADR                                                    | Decision | Title                                                   | Status                                 | ⚑   |
| ------------------------------------------------------ | -------- | ------------------------------------------------------- | -------------------------------------- | --- |
| [0001](0001-typescript-nextjs-supabase.md)             | D1       | TypeScript, Next.js and Supabase in an EU region        | Accepted — awaiting human confirmation | ⚑   |
| [0002](0002-pnpm-monorepo-layout.md)                   | D2       | pnpm monorepo and package layout                        | Accepted (given by build guide)        |     |
| [0003](0003-framework-free-domain-commands-queries.md) | D3       | Framework-free domain logic behind commands and queries | Accepted (given by build guide)        |     |
| [0004](0004-sql-first-database-kysely.md)              | D4       | SQL-first database with Kysely on a direct connection   | Accepted (given by build guide)        |     |
| [0005](0005-browser-never-touches-tables.md)           | D5       | The browser never reads or writes tables                | Accepted (given by build guide)        |     |
| [0006](0006-row-level-security-request-role.md)        | D6       | Row-level security under a non-owner request role       | Accepted (given by build guide)        |     |
| [0007](0007-local-supabase-for-dev-and-tests.md)       | D7       | Local Supabase for development and tests                | Accepted — awaiting human confirmation | ⚑   |
| [0008](0008-worker-postgres-job-queue.md)              | D8       | Background work in a worker with a Postgres job queue   | Accepted — awaiting human confirmation | ⚑   |
| [0009](0009-mobile-pwa-under-m.md)                     | D9       | Phase 1 mobile is a PWA under `/m`                      | Accepted — awaiting human confirmation | ⚑   |
| [0010](0010-no-pms-writes-phase-1.md)                  | D10      | AIDEA never writes to the PMS in Phase 1                | Accepted — awaiting human confirmation | ⚑   |
| [0011](0011-weighted-average-cost.md)                  | D11      | Weighted average cost per item per property             | Accepted — awaiting human confirmation | ⚑   |
| [0012](0012-croatian-english-eu-data.md)               | D12      | Croatian and English UI, tenant data in the EU          | Accepted (given by build guide)        |     |
| [0013](0013-current-stable-versions.md)                | D13      | Current stable versions, verified against documentation | Accepted (given by build guide)        |     |

## Rules

- Changing any of these decisions needs a human's agreement and a new ADR that supersedes the old one (build guide section 3). Do not edit the decision of an accepted ADR; add a new record and set the old status to `Superseded by ADR NNNN`.
- When a human confirms a ⚑ decision, change its status to `Accepted`, fill in `Agreed by` with the name and date, and note it in `docs/DECISIONS.md`.
- New ADRs start from [0000-template.md](0000-template.md) and take the next free number. The staff sign-in design (build guide 4.5) is due as an ADR during M1.
- Day-to-day decisions that do not need a full record go in `docs/DECISIONS.md`.
