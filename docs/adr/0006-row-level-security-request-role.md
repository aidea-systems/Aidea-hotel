# ADR 0006: Row-level security under a non-owner request role

- **Status:** Accepted (given by build guide)
- **Date:** 2026-12-04
- **Decision id:** D6
- **Agreed by:** given by the build guide

## Context

The system is multi-tenant: organisations, and properties inside them, must not see each other's data (PRD §25, §29.2). Application code filters by organisation and property, but one missed `WHERE` clause in one query would be a data leak. A second, independent line of defence is needed.

## Decision

- Every tenant-owned table has row-level security enabled and at least one policy. Policies have one uniform shape: organisation isolation on `organization_id`, plus property isolation on `property_id` where the table has it.
- Request transactions run under a database role that does not own the tables and does not have `BYPASSRLS`.
- At the start of each request transaction the organisation, the permitted properties and the user are set with `set_config(..., true)`, so the values last for that transaction only. Policies read those settings.
- The Supabase service-role key is never used on a request path.

RLS handles isolation only. Action-level permissions stay in `authorize(ctx, permission, scope)` (build guide 4.2).

## Consequences

- A forgotten filter returns no rows from other tenants instead of leaking them.
- All request-path database work must go through one transaction wrapper that sets the context. A query issued outside it sees nothing, which is the safe failure.
- Transaction-scoped settings work with connection pooling in transaction mode, because nothing persists on the connection.
- Policies add cost to every query. The uniform shape keeps that cost predictable, and the tenant columns need indexes.
- Migrations, seeds and the worker's maintenance jobs need a different, privileged role. Which code may use it has to be kept short and reviewed.
- Tests must run as the request role. Running them as the table owner would hide missing policies.

## Alternatives considered

- **Application filtering only.** Depends on every query being right, forever.
- **Supabase's built-in JWT-based policies with the data API.** Designed for browser access to tables, which ADR 0005 rules out. It also ties policies to the auth token format.
- **A schema or database per tenant.** Strong isolation, but migrations and cross-property reporting become much harder. Does not fit a hierarchy of organisation, legal entity and property.

## Enforced by

- A test that fails if any tenant table lacks RLS or a policy (M1 acceptance criterion).
- A shared cross-tenant test helper applied to every command, query and route: a user of tenant A gets nothing from tenant B, and a user scoped to one property cannot see a sibling property (M1).
- A check that the request role is not a table owner and has no `BYPASSRLS` (M1).
- A lint rule or secret scan that fails when the service-role key is referenced from request-path code — not yet enforced, due in M1.
