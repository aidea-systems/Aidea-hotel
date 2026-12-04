# ADR 0003: Framework-free domain logic behind commands and queries

- **Status:** Accepted (given by build guide)
- **Date:** 2026-12-04
- **Decision id:** D3
- **Agreed by:** given by the build guide

## Context

The same business operations will be called from several places: Next.js pages, the worker, the offline queue replaying actions, integration handlers, and later a public REST API, other AIDEA applications and an AI assistant running under the user's permissions (build guide 4.2, §11). If the rules live in server actions and route handlers, each new caller copies them or goes around them.

## Decision

Domain logic is plain TypeScript in `packages/core` and `packages/hotel`. It is exposed as:

- **commands**, which change state, and
- **queries**, which read it.

Each takes a request context (organisation, properties, user, request id) and typed input, and returns a typed result. Each one calls `authorize(ctx, permission, scope)` itself.

Next.js server actions and route handlers are thin. They authenticate, build the context, call exactly one command or query, and map the result to a response. They contain no business rules.

## Consequences

- Permissions, idempotency and audit have one enforcement point per operation, whichever caller is used.
- Domain code can be tested without starting Next.js.
- A REST API or another AIDEA app can be added as a new thin layer over the same commands.
- More structure than writing logic inline in a server action. Simple CRUD screens still need a command and a query.
- Domain packages cannot use Next.js conveniences such as cache helpers, cookies or redirects. Those stay in the app layer.
- Modules talk through exported commands, queries and domain events. A module does not read another module's tables (build guide 4.1), so some reads need an extra query on the owning module.

## Alternatives considered

- **Logic inside server actions.** Fastest for the first screen. Binds every rule to one framework and one caller.
- **A separate API service now.** Gives the same isolation at the price of a second deployable. Deferred, not rejected: this decision keeps it cheap to add.
- **Full CQRS with separate read and write stores.** More than Phase 1 needs. Projections are used only where the guide asks for them (stock balances, read models).

## Enforced by

- Lint rule: `packages/core` and `packages/hotel` may not import `next`, `react` or anything from `apps/` (M0, part of the module-boundary check).
- The cross-tenant test helper and the permission-matrix test are applied to every command and query, which only works if all behaviour sits behind them (M1).
- Review checklist item: a server action or route handler that contains a business rule is a finding (build guide §12, independent review).
