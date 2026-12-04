---
paths:
  - "supabase/migrations/**/*.sql"
  - "supabase/seed.sql"
  - "packages/db/**/*.ts"
---

# Migrations and schema

- Hand-written SQL, created with `pnpm db:new <name>`. Never edit a migration that is committed: add a new one. A hook blocks edits to migrations git already tracks.
- A destructive migration (drop, type narrowing, data rewrite) needs a human's approval first. Stop and ask.
- Every tenant-owned table: `organization_id uuid not null`. Property-scoped tables also `property_id`. Enable RLS and add the uniform policy in the same migration that creates the table. A test fails if a tenant table lacks RLS or a policy.
- Primary keys are time-ordered UUIDs. External system ids live in a mapping table, never as primary keys.
- Money: integer minor units (`bigint`) plus an ISO currency code column. Unit costs `numeric(18,6)`. Quantities `numeric(18,4)` in the item's base unit. No `float`, `real` or `double precision` for money or quantity.
- Time: `timestamptz`. Hotel-day facts key on `business_date date`, supplied by the PMS, never derived from the clock.
- Tax rates are rows with validity dates per legal entity. Never a constant.
- Append-only tables (stock movements, cost entries, approval decisions, audit log, inbound integration events): revoke `UPDATE` and `DELETE` or block them with a trigger, and add a test that proves an update and a delete both fail.
- Master and transactional tables get the row-level audit trigger in the same migration.
- Master data is deactivated (`deactivated_at`), never deleted. Transactions are never deleted.
- After a schema change run `pnpm db:reset` then `pnpm db:types`, and commit the regenerated `packages/db/src/generated/types.ts`. Never edit that file by hand.
- `numeric` and `bigint` arrive in TypeScript as strings. Keep it that way; do not register a parser that turns them into numbers.
