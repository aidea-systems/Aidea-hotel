# ADR 0007: Local Supabase for development and tests

- **Status:** Accepted — awaiting human confirmation
- **Date:** 2026-12-04
- **Decision id:** D7 ⚑
- **Agreed by:** given by the build guide; confirmation by the AIDEA developers pending

## Context

The tests that matter most need a real database: RLS coverage, cross-tenant access, append-only enforcement, ledger property tests and parallel posting (build guide §8). They create and destroy data freely and must start from a known state on every run. A shared remote database cannot be wiped per run without developers and CI stepping on each other.

## Decision

- Development and automated tests use a local Supabase stack, started with the Supabase CLI. It runs in Docker.
- Staging and production are remote Supabase projects in an EU region.
- If the team decides to stay remote-only, CI gets its own disposable project instead.

## Consequences

- Tests can reset the database on every run and run offline.
- Migrations are exercised from an empty database on each reset, which catches migrations that only work on top of existing data.
- **Docker is a prerequisite on every developer machine and in CI.** As of 2026-12-04 Docker is not installed on the current development machine, so database tests cannot run there yet. Until it is installed, or a disposable remote project is chosen, `pnpm verify` cannot be fully green on that machine. This is tracked in `docs/OPEN_QUESTIONS.md` under "Questions for AIDEA humans".
- Docker Desktop has licence terms that depend on the size of the company using it. The humans should check the current terms before installing it. Any container runtime that the Supabase CLI supports would also do.
- The local stack is close to the hosted platform but is not the same thing. Platform settings (auth configuration, storage limits, network rules) still need a check on staging.
- The local stack uses several gigabytes of disk and memory.

## Alternatives considered

- **Remote-only development against a shared project.** No local setup. Tests cannot wipe data safely and would be slow and flaky across a network.
- **A disposable remote project per CI run or per developer.** Works without Docker. Costs money per project and makes test runs depend on the network. This is the fallback named in the decision.
- **A plain or embedded Postgres without the Supabase stack.** Light and fast. It lacks the Supabase roles and auth schema, so tests would run against something different from production. Not chosen without a human decision, because it changes D7.

## Enforced by

- Database tests connect to the local stack and fail, not skip, when it is unreachable (M0).
- CI starts the local stack before running `pnpm verify` (M0; unproven until the repository has a remote and CI has run once).
