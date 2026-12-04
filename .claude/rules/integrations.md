---
paths:
  - "packages/core/src/integrations/**"
  - "packages/hotel/src/pms/**"
  - "docs/integrations/**"
---

# Integrations and PMS adapters

- Never write a vendor's endpoint paths, payload shapes or auth flows from memory. They come from documentation or a sandbox the humans supplied. Write the field mapping in `docs/integrations/<system>.md` first, then the adapter.
- AIDEA never writes to the PMS in Phase 1 (D10). It reads, and shows staff what to update in the PMS.
- Inbound events are stored raw before processing, each with a dedupe key. Handlers are idempotent: delivering the same events twice, or out of order, leaves the read model identical.
- Syncs keep checkpoints and resume where they stopped. Failures retry with backoff, then go to the dead-letter queue, with manual replay.
- Credentials are encrypted with a key that is not stored in the database. No secrets and no personal data in logs.
- Guest data: store the minimum only. Reservation id, room, dates, adult and child counts, a VIP or service-level flag, segment codes. No names, contact details, identity documents or payment data.
- The business date comes from the PMS. Never derive it from the clock.
- PMS-sourced KPIs (occupancy, rooms sold, room revenue, ADR, RevPAR) use the PMS's own daily figures. Where AIDEA can also compute one, show the difference.
- A source is validated only when a human signs off its reconciliation report. Unvalidated sources carry a visible badge.
- The framework lives in Core and knows nothing about hotels. The PMS adapter interface and its implementations live in `packages/hotel`. Build order: simulator, file import, OPERA Cloud skeleton. Nothing for Leasy until discovery says what it is.
