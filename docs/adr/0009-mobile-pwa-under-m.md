# ADR 0009: Phase 1 mobile is a PWA under `/m`

- **Status:** Accepted — awaiting human confirmation
- **Date:** 2026-12-04
- **Decision id:** D9 ⚑
- **Agreed by:** given by the build guide; confirmation by the AIDEA developers pending

## Context

Housekeeping attendants and maintenance technicians work away from a desk and need task lists, checklists, consumption entry, photos and QR scanning on a phone (PRD §24.1, §24.2). Connectivity on hotel floors and in basement stores is often poor (PRD §29.4). The team is two developers, and what devices the staff actually have is not yet known (`docs/OPEN_QUESTIONS.md`, A6).

## Decision

- Phase 1 mobile is a progressive web app inside `apps/web`, under the `/m` route, for housekeeping and maintenance.
- It is phone-first and has an offline queue: actions taken without a network are stored on the device and replayed when the network returns.
- No native apps in Phase 1. The management "app" (PRD §24.3) is the responsive web dashboard.

## Consequences

- One codebase, one deployment, no app-store review cycle. A fix reaches every device on the next load.
- The offline queue uses the same idempotency keys as every other posting (build guide 4.3). A replayed action returns the first result, so reconnecting cannot create duplicates.
- Offline support is limited to queued actions on data already loaded. It is not a full offline copy of the system.
- Conflicts are possible: a task may have been reassigned or completed by someone else while the device was offline. Each queued command needs a defined outcome for that case.
- Browser limits apply and vary by device: background sync, storage that the browser may evict, camera access for QR scanning, push notifications. These need testing on the actual low-end Android devices the staff use.
- Shared devices and staff without work email make sign-in a design problem of its own. An ADR for staff sign-in is due in M1 and nothing is built for it before a human decides (build guide 4.5).
- If the PWA proves insufficient, native apps are a Phase 2 item (build guide §11). Thin handlers over commands (ADR 0003) keep that affordable.

## Alternatives considered

- **Native apps (or React Native) now.** Better offline storage, background work and scanning. A second codebase and a release process for two developers, before we know the PWA is not enough.
- **Responsive back-office pages only, no offline queue.** Cheapest. Fails on the floors where staff work.

## Enforced by

- Test: on a phone-sized viewport, an attendant completes a room whose consumption equals the standard in three taps or fewer (M6 acceptance criterion).
- Test: five rooms completed with the network off sync once it returns, with no duplicates (M6).
- Test: scanning a QR code on a phone opens the asset and lets the user report a fault (M7).
- Not yet enforced before M6.
