# ADR 0001: TypeScript, Next.js and Supabase in an EU region

- **Status:** Accepted — awaiting human confirmation
- **Date:** 2026-12-04
- **Decision id:** D1 ⚑
- **Agreed by:** given by the build guide; confirmation by the AIDEA developers pending

## Context

AIDEA Hotel OS is the first industry application on a shared AIDEA Core (PRD §26). Identity, organisations, permissions, catalogue, inventory, procurement, finance and reporting must later serve AIDEA Cafe and AIDEA Club as well. A two-developer team builds and operates all of it. The pilot client is in Croatia and tenant data has to stay in the EU (D12).

## Decision

- TypeScript in strict mode everywhere: web app, worker, domain packages, scripts.
- Next.js with the App Router for the web application.
- Supabase for Postgres, Auth and Storage, hosted in an EU region.

## Consequences

- One language and one type system across the stack. Types generated from the database (ADR 0004) reach the UI without a translation layer.
- Core can be shared with AIDEA's other products because they use the same stack.
- The team operates one managed platform instead of separate database, auth and file services.
- We depend on Supabase for auth sessions, MFA and storage. Leaving it later means replacing those three, not only moving a Postgres database. Keeping domain logic framework-free (ADR 0003) and the browser away from tables (ADR 0005) limits how far that dependency spreads.
- Next.js request handling is short-lived. Polling, retries and scheduled jobs need a separate process (ADR 0008).
- Strict mode slows the first version of some code. That is accepted for stock and money logic.

## Alternatives considered

- **A separate backend service (NestJS, Go or similar) with its own API.** A cleaner split, but two deployables and a network contract to maintain from day one, for two developers. ADR 0003 keeps this option open.
- **Self-managed Postgres with a separate auth provider.** More control, more operations work, and no stack shared with the other AIDEA products.
- **A non-TypeScript backend.** Loses end-to-end types and splits the team's attention across two ecosystems.

## Enforced by

- `strict` TypeScript settings in the shared compiler configuration; the typecheck is part of `pnpm verify` and CI (M0).
- The Supabase project region is a deployment setting and cannot be checked by a test. It is verified by hand when the staging and production projects are created and recorded in `docs/DECISIONS.md` — not yet enforced, due before M9.
