# ADR 0011: Weighted average cost per item per property

- **Status:** Accepted — awaiting human confirmation
- **Date:** 2026-12-04
- **Decision id:** D11 ⚑
- **Agreed by:** given by the build guide; confirmation by the AIDEA developers pending, and by the hotel's accountant in discovery (`docs/OPEN_QUESTIONS.md`, A8)

## Context

Every stock movement needs a unit cost so that issues, write-offs and consumption can be turned into money for the cost ledger (build guide 5.1, 5.6). Inventory value is a dashboard tile. The valuation method decides what an issue costs when receipts came in at different prices. Which method the hotel's accountant uses today is not known.

## Decision

- Stock is valued at weighted average cost, per item, per property.
- The valuation method is stored per property, so that FIFO can be added later without changing the data model.

Each movement stores the unit cost at posting. Unit costs are `numeric(18,6)` and money amounts are integer minor units with a currency code (build guide 4.3).

## Consequences

- Simple to explain: a receipt changes the average; an issue leaves at the current average.
- One average per item per property. A transfer between locations of the same property does not change the cost; a transfer between properties does.
- AIDEA's stock value will differ from the accountant's if they use another method. Until A8 is answered, inventory value is management information and must not be presented as matching the books.
- Rounding needs a fixed rule. Quantity times a six-decimal unit cost has to become integer minor units the same way everywhere, or the ledger and the balances drift apart. The rule is written once and tested against a reference implementation.
- Negative stock, where a location allows it, makes the average undefined at the moment the quantity crosses zero. The posting logic needs a defined behaviour for that case and a test for it.
- Corrections are reversing rows (append-only ledger). A late correction to an old receipt price does not rewrite the cost of issues already posted.
- Lots do not carry their own cost under this method, even when lot tracking is on.

## Alternatives considered

- **FIFO.** Tracks cost layers, which fits lot tracking and is preferred by some accountants. More complex postings and rebuilds. Kept possible by the per-property method setting.
- **Standard cost with variances.** Stable issue costs, but someone has to maintain the standards.
- **Last purchase price.** Easy, but stock value jumps with every delivery and does not reconcile to what was paid.

## Enforced by

- Property-based tests on random movement sequences: balances equal the fold of the ledger, and valuation matches a reference implementation (M4 acceptance criterion).
- The rebuild command reproduces balances and average costs exactly (M4).
- Not yet enforced before M4.
