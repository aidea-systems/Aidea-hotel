# ADR 0008: Background work in a worker with a Postgres job queue

- **Status:** Accepted — awaiting human confirmation
- **Date:** 2026-12-04
- **Decision id:** D8 ⚑
- **Agreed by:** given by the build guide; confirmation by the AIDEA developers pending

## Context

Much of the system's work does not fit inside a web request: polling the PMS, retrying failed integration calls with backoff, delivering outbox events, running imports, generating reports, evaluating alert rules and creating preventive-maintenance work orders (build guide 4.4, 6.1). Request-scoped functions have time limits and no memory between calls.

Events must be written in the same transaction as the change that caused them. That is only possible if the queue lives in the same database as the data.

## Decision

- Background work runs in `apps/worker`, a long-running Node process.
- Jobs are stored in Postgres. There is no Redis and no external queue service.
- Domain events are written to an outbox table in the same transaction as the change. The worker delivers them at least once, and handlers are idempotent.

## Consequences

- Enqueueing a job or an event is part of the business transaction. It cannot be lost between a commit and a queue call, and it cannot fire for a change that rolled back.
- One fewer service to run, secure and pay for.
- The worker is a second deployable that needs hosting, restarts, logs and monitoring. Where it is hosted in the EU is still to be decided.
- At-least-once delivery means every handler must tolerate running twice. This is a design constraint on all handlers, tested from M2.
- A Postgres queue has lower throughput than a dedicated broker. Phase 1 volumes (one property, events per room per day) are far below that limit; the load test in M9 confirms it.
- Queue tables grow and need cleanup jobs and sensible indexes.
- The worker needs database access beyond a single tenant's rows to pick up jobs. It then runs each job under the tenant context of that job (ADR 0006).

## Alternatives considered

- **Scheduled serverless functions.** No process to run. Time limits and cold starts make long syncs and backoff awkward, and checkpoints become mandatory for even small tasks.
- **Redis with a queue library.** Mature and fast. Adds a service, and a job enqueued outside the database transaction can be lost or can run for a rolled-back change.
- **Database-side scheduling only (cron inside Postgres).** Fine for simple schedules. Not suited to calling external systems with retries.

## Enforced by

- Test: killing the worker in the middle of a job leads to a retry with no duplicated side effect (M2 acceptance criterion).
- Test: an event and its originating change commit or roll back together (M2).
- Not yet enforced before M2; M0 contains only the worker process skeleton.
