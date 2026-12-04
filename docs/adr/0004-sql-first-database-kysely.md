# ADR 0004: SQL-first database with Kysely on a direct connection

- **Status:** Accepted (given by build guide)
- **Date:** 2026-12-04
- **Decision id:** D4
- **Agreed by:** given by the build guide

## Context

Stock, cost and approval postings touch several tables and must be atomic: a movement, its balance projection, an outbox event and an idempotency record commit together or not at all (build guide 4.3, 4.4). Balances are locked inside the transaction. Reporting needs joins, window functions and aggregates. The database also carries rules of its own: row-level security, append-only tables, audit triggers and constraints.

## Decision

- The schema is written by hand as SQL migrations, managed with the Supabase CLI. An applied migration is never edited; a change is a new migration.
- TypeScript types are generated from the database, never written by hand.
- Application code uses Kysely, a typed query builder, over a direct Postgres connection with real transactions.

## Consequences

- Everything Postgres offers is available and visible in the migration: policies, triggers, privileges, partial indexes, check constraints.
- Multi-table writes run in one transaction with explicit row locks.
- Queries are type-checked against the real schema, so a renamed column breaks the build.
- No migration generator. Every schema change is typed out, and the developer needs to know SQL well.
- Generated types must be refreshed after each migration. A stale types file causes confusing errors, so CI should fail when the generated file differs from the database.
- A direct connection from a serverless environment needs connection pooling to be planned for staging and production.
- Kysely does not validate raw SQL fragments. Reports written as raw SQL need database tests of their own.

## Alternatives considered

- **Supabase client (PostgREST) for data access.** No multi-statement transactions from the client, and it would put table access on the request path in a way ADR 0005 and ADR 0006 rule out.
- **An ORM with schema-driven migrations (Prisma, Drizzle).** Faster for simple models. Weak on RLS policies, triggers and privileges, which would end up in hand-written SQL anyway, leaving two sources of truth.
- **Raw SQL strings with a driver.** Full control, no type safety.

## Enforced by

- The edit hook that blocks changes to existing migration files (M0, Claude Code project setup, build guide 9.3).
- Database tests run against a real Postgres with all migrations applied; there is no mocked database (build guide §8).
- A check that generated types match the migrated database — not yet enforced, due in M1 when the first tenant tables exist.
