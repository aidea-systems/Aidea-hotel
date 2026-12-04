---
paths:
  - "packages/core/src/inventory/**"
  - "packages/core/src/procurement/**"
  - "packages/core/src/finance/**"
  - "packages/core/src/approvals/**"
---

# Posting stock, money and approvals

Read build guide 4.3 and 5.1 before changing anything here. Schema, permission, money and stock logic need an approved plan in `docs/plans/` first.

- The ledger is the truth. Stock movements, cost entries and approval decisions are append-only: no `UPDATE`, no `DELETE`. A correction is a new reversing row that references the original.
- Balances are a projection, updated in the same transaction as the ledger row and rebuildable from the ledger. The rebuild must reproduce them exactly.
- Every posting command takes a client-generated idempotency key held under a unique constraint. A replay returns the first result and writes nothing.
- A posting that changes a balance locks the balance row inside its transaction. Negative stock is refused unless the location allows it; when it happens, raise an alert.
- One transaction per command: ledger row, balance, audit and outbox event commit together or not at all.
- No floating point. Money is integer minor units plus currency. Quantities and unit costs are decimal strings handled with a decimal library or in SQL, never with JavaScript `number` arithmetic.
- Every command and query calls `authorize(ctx, permission, scope)`. Approval limits are enforced in the command, not in the UI. A requester does not approve their own request unless a policy says so.
- Recognition rule: stock items become cost when issued, consumed or written off; non-stock purchases become cost on receipt. Purchasing spend is reported separately and labelled as spend.
- Nothing hotel-specific in these modules. A room is a Location; expected-consumption lines arrive from Hotel through the generic engine.
- Tests that must exist: property-based ledger tests (balances equal the fold of the ledger), a parallel-issue test, idempotent replay, append-only enforcement, cross-tenant access.
