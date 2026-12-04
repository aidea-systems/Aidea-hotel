# ADR 0005: The browser never reads or writes tables

- **Status:** Accepted (given by build guide)
- **Date:** 2026-12-04
- **Decision id:** D5
- **Agreed by:** given by the build guide

## Context

Supabase lets a browser query tables directly, protected by row-level security. That makes the browser a second data-access path. Action-level permissions, idempotency keys, approval rules and audit context are applied in commands (ADR 0003), and a direct table call would skip all of them. The system promises numbers people can trust; a path that bypasses the posting logic breaks that promise.

## Decision

In the browser, the Supabase client is used for two things only:

1. the auth session, and
2. uploads to Storage through signed URLs.

All reads and writes of application data go through the server: a server component, server action or route handler that calls one command or query.

## Consequences

- One enforcement point for permissions, idempotency and audit.
- The data API does not need to be exposed for application tables, which reduces the attack surface.
- No client-side realtime subscriptions to tables. Live updates, where needed, come from the server (polling or a server-pushed channel designed later).
- The `/m` offline queue cannot write to the database directly. It replays commands through the server with idempotency keys once the network returns (D9, build guide 4.3).
- Every read needs a server round trip. Pages must be designed with that in mind, especially on slow hotel Wi-Fi.

## Alternatives considered

- **Direct table access from the browser under RLS.** Less server code. RLS can isolate tenants but cannot express approval limits, idempotent posting or the audit context, so the rules would exist twice or not at all.
- **Direct reads, server-side writes.** Tempting for lists. It still gives two read paths with different permission logic, and "a button is hidden" would start to stand in for a control.

## Enforced by

- Lint rule that forbids `.from(...)` and `.rpc(...)` on the Supabase client in browser code and restricts the Supabase client import to the auth and upload modules — not yet enforced, due in M1 when the auth client is introduced.
- Database privileges: the roles used by the browser-facing API have no privileges on application tables, so a direct call fails even if the lint rule is missed (M1, tested with the RLS coverage test).
