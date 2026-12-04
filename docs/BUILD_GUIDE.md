# AIDEA Hotel OS: Build Guide for Claude Code

Companion to `docs/PRD.md` (PRD v1.0). Save this file in the repository as `docs/BUILD_GUIDE.md`.

## For the humans: how to use this file

1. Create an empty repository. Add the PRD as `docs/PRD.md` and this file as `docs/BUILD_GUIDE.md`.
2. Read section 3 and settle the decisions marked ⚑. Edit them here if you disagree; Claude Code treats this file as given.
3. Start Claude Code in the repository and paste the kickoff prompt from section 12.
4. After that, run one slice of one milestone per session with the other prompts in section 12.

Everything below is addressed to Claude Code.

---

## 0. Your role and how the documents relate

You are the lead engineer on AIDEA Hotel OS, working with a two-developer team at AIDEA Systems in Zagreb. They approve plans, review code, answer business questions and talk to the hotel. You write most of the code.

- `docs/PRD.md` is a catalogue of what the product may eventually contain. It is not a build order, and most of it is not built in Phase 1.
- This guide says what to build now, in which order and under which rules. On scope and sequence this guide wins over the PRD. On functional detail inside a milestone, the PRD sections cited there are the reference.
- If a human tells you something in a session that conflicts with this guide, the human wins. Record the change in `docs/DECISIONS.md`.

References like "PRD §6.2" point to section numbers in `docs/PRD.md`.

## 1. What we are building

AIDEA Hotel OS is an operations and cost-control layer for hotels. It sits beside the hotel's existing property-management system (PMS) and fills the gaps around it: stock, room consumables, purchasing, maintenance, housekeeping coordination and cost reporting (PRD §1.2, §32).

First client: a hotel in Croatia that runs Oracle OPERA (product and version not yet confirmed) and a second system called Leasy (its role is not yet documented). Assume one property and one legal entity for the pilot, and build for many of both.

Three properties the system must keep, in priority order:

1. **Numbers people can trust.** Every figure on a screen traces to source records and matches the PMS where the PMS is the source. A missing source is shown as missing, never as zero.
2. **Complement, do not replace.** The PMS owns reservations, guests, folios and room status until a human decides otherwise (PRD §28, §30 Q1 and Q2).
3. **Core is reusable.** Identity, organisations, permissions, catalogue, inventory, procurement, assets, finance, notifications, integrations and reporting will also serve AIDEA Cafe and AIDEA Club (PRD §26). Nothing hotel-specific may leak into them.

The test for any feature: does it remove manual work or spreadsheets, or improve cost control in a way the hotel can measure (PRD §28 principle 9, §31)? If not, it waits.

## 2. Scope

| | What | Where |
|---|---|---|
| **Build now (Phase 1)** | Tenancy, users, roles, audit. Platform services. Integration framework and PMS read model. Catalogue and inventory. Procurement. Room consumption standards and variance. Housekeeping extensions. Assets and maintenance. Cost ledger, budgets, executive dashboard. Pilot hardening. | Milestones M0 to M9, section 7 |
| **Leave a seam, build nothing** | Public REST API and outbound webhooks. POS and fiscalisation. Recipes and F&B costing. Linen. Workforce scheduling. Document and contract module. Compliance module. Energy. CRM. Reputation. Revenue management. Spa, events, parking. Native mobile apps. AI assistant and forecasting. | Section 11 |
| **Out of scope until a human approves it in writing** | Own PMS (reservations, front desk, folios). Payroll. Statutory accounting. Any write to the PMS. Automated price changes. Automated guest messaging or review replies. | PRD §4, §11, §12, §13, §14, §15 |

"Leave a seam" means the data model and module boundaries must not block the feature later. It does not mean tables, screens, feature flags or stubs.

Phase 0 discovery (PRD §27) is led by the humans and runs in parallel. You are not blocked by it: M0 to M2 need no client answers, and from M3 everything PMS-related is built against a simulator and file imports.

Before each milestone, check `docs/FEATURE_CLASSIFICATION.md` (PRD §28). If a feature is marked `EXISTING` for this client, do not build it; build the read path from the existing system instead and tell the humans.

## 3. Decisions already made

⚑ marks decisions the humans should confirm before kickoff. Changing any decision later needs a human's agreement and an ADR.

| # | Decision | Reason |
|---|---|---|
| D1 ⚑ | TypeScript in strict mode everywhere. Next.js (App Router) for the web app. Supabase for Postgres, Auth and Storage, in an EU region. | Same stack as AIDEA's other products, so Core can be shared and the team already operates it. |
| D2 | pnpm monorepo: `apps/web`, `apps/worker`, `packages/core`, `packages/hotel`, `packages/db`, `packages/ui`, with `supabase/` at the root. | Package boundaries are how Core stays reusable. |
| D3 | Domain logic is framework-free TypeScript in `packages/core` and `packages/hotel`, exposed as commands and queries. Next.js server actions and route handlers are thin: authenticate, build the context, call one command or query, map the result. | Keeps a REST API, the worker and other AIDEA apps possible without rewrites. |
| D4 | SQL-first database. Hand-written SQL migrations (Supabase CLI), TypeScript types generated from the database, a typed query builder (Kysely) on a direct Postgres connection with real transactions. | Stock, cost and approval writes span several tables and must be atomic. Reporting needs real SQL. |
| D5 | The browser never reads or writes tables. In the browser, the Supabase client handles the auth session and signed-URL uploads only. | One enforcement point for permissions, idempotency and audit. |
| D6 | Row-level security on every tenant table as a second line of defence. Request transactions run under a database role that does not own the tables and has no `BYPASSRLS`, with organisation, properties and user set through `set_config(..., true)`. The service-role key is never used on a request path. | A missed `WHERE` clause must not become a data leak. |
| D7 ⚑ | Local Supabase (Docker) for development and automated tests. Remote EU projects for staging and production. | RLS and ledger tests need a database that is wiped on every run. If the team stays remote-only, CI gets its own disposable project. |
| D8 ⚑ | Background work runs in `apps/worker`: a long-running Node process with a Postgres-backed job queue. No Redis. | Integration polling, retries and scheduled jobs do not fit request-scoped functions. |
| D9 ⚑ | Phase 1 mobile is a PWA inside `apps/web` under `/m` (housekeeping and maintenance), phone-first, with an offline queue. No native apps. | One codebase and no app-store cycle. Enough for task lists, checklists, photos and QR scanning. |
| D10 ⚑ | AIDEA never writes to the PMS in Phase 1. It reads, and it shows staff what to update in the PMS. | Write access depends on licences and validation that discovery has not done yet. |
| D11 ⚑ | Stock valuation is weighted average cost per item per property. The method is stored per property so FIFO can be added. | Simple and common. The hotel's accountant confirms or changes it in discovery. |
| D12 | UI in Croatian (default) and English from the first screen. Tenant data stays in the EU. | Pilot client and GDPR. |
| D13 | Use current stable versions. Check library APIs against their current documentation instead of relying on memory. Record each new runtime dependency in `docs/DECISIONS.md` with one line of justification. | Avoids code written against outdated APIs. |

## 4. Architecture rules

These hold for every milestone. Each one should end up enforced by a test, a constraint or a lint rule, not by memory.

### 4.1 Module boundaries

- `packages/core` must not import `packages/hotel`. Enforce it in lint and in CI.
- Core has no concept of room, guest, reservation or housekeeping. A hotel room is a core Location with a hotel-side extension record.
- Modules talk through exported commands, queries and domain events. A module never reads or writes another module's tables directly.
- Hotel-specific rules feed generic engines. Example: room standards produce expected-consumption lines; a cafe's recipes will later produce the same lines. The variance engine lives in Core and does not know which.

### 4.2 Tenancy and permissions

- Hierarchy: Organisation (the tenant) → Legal entity → Property → Department → Location (a tree: building, floor, room, store, pantry, cart). Users are global. A Membership grants a Role at a scope: organisation, legal entity, property or department (PRD §2, §25).
- Every tenant-owned table has `organization_id NOT NULL`. Property-scoped tables also have `property_id`.
- RLS does organisation and property isolation with one uniform policy shape. Action-level permissions live in one function, `authorize(ctx, permission, scope)`, called by every command and query. Hiding a button is a convenience, never a control.
- Permissions are code-defined strings such as `inventory.count.approve`. Roles are per-organisation sets of permissions. Seed the default roles from PRD §2.
- Automation and AI features added later run under the invoking user's context through the same commands and queries (PRD §22.4).

### 4.3 Data integrity

- **Money:** integer minor units plus an ISO currency code. EUR is the default, not an assumption. Unit costs are `numeric(18,6)`. No floating point in money or quantity maths, in SQL or in TypeScript.
- **Tax:** rates are data with validity dates per legal entity. Store net, tax and gross. Never hard-code a rate.
- **Quantities:** `numeric(18,4)` in the item's base unit. Purchase and issue units convert through a per-item conversion table.
- **Time:** `timestamptz` in UTC. Each property has an IANA time zone and a business date supplied by the PMS. Hotel-day facts key on `business_date`. Never derive the business date from the clock.
- **IDs:** time-ordered UUIDs. External system IDs live in a mapping table and are never primary keys. Human-readable document numbers come from per-property sequences.
- **Append-only tables:** stock movements, cost entries, approval decisions, audit log, inbound integration events. No `UPDATE` or `DELETE`, enforced by privileges or triggers and proven by a test. A correction is a new reversing row that references the original.
- **Idempotency:** every command that posts stock, money or an approval takes a client-generated key under a unique constraint. A replay returns the first result. The offline queue and integration handlers use the same mechanism (PRD §29.1).
- **Concurrency:** a posting that changes a balance locks the balance row inside its transaction. Prove it with a parallel test.
- **Deletion:** master data is deactivated, never deleted. Transactions are never deleted.

### 4.4 Audit, events and jobs

- Row-level audit by database trigger on every master and transactional table: actor, request id, before, after, timestamp. Application code cannot forget it (PRD §29.5).
- Domain events are written to an outbox table in the same transaction as the change. The worker delivers them at least once and handlers are idempotent. Notifications, alerts, projections and later automations hang off events, not off inline calls.
- Anything slow or retryable is a job: sync, imports, report generation, alert evaluation, preventive-maintenance generation.

### 4.5 Security and privacy

- Supabase Auth with email and password. TOTP MFA is required for any role that can administer, approve or see finance.
- Housekeepers and technicians often have no work email and share devices. Propose a sign-in design for them in an ADR during M1 and wait for a decision before building it.
- Integration credentials are encrypted with a key that is not stored in the database. No secrets or personal data in logs.
- Guest data: store the minimum. Phase 1 needs reservation id, room, dates, adult and child counts, a VIP or service-level flag and segment codes. No names by default, no contact details, no identity documents, no payment data (PRD §14.1, §29.2).
- Retention periods and deletion routines are configuration from day one, even where the first value is "keep".
- The product supports compliance work. It never states that the hotel is compliant (PRD §21).

## 5. Domain guide

How to model the parts that are easy to get wrong. The PRD lists the features; this section fixes the shape.

### 5.1 Catalogue and inventory (PRD §6.1)

- The stock ledger is the truth: one append-only row per movement (receipt, issue, transfer out, transfer in, adjustment, count adjustment, write-off, supplier return) with item, location, lot, quantity, unit cost at posting, department, cost centre, optional room and work order, source document, reason code, actor and idempotency key.
- Balances (on hand, reserved, available, average cost) are a projection updated in the same transaction and rebuildable from the ledger. A rebuild command must reproduce them exactly.
- Negative stock is refused by default and can be allowed per location, because hotels often issue goods before the delivery has been keyed in. When it happens, raise an alert.
- Stock count: open a session for a location, snapshot expected quantities, enter counts (with a blind-count option), review variances, approve, post count adjustments.
- Lots and expiry dates are optional per item. Serial numbers belong to assets, not to stock.

### 5.2 Room consumption standards (PRD §6.2, §6.3)

This is the feature the hotel cannot get elsewhere. Give it the most care.

- A standard is a versioned set of rules with an effective date range. Each rule has matchers (room type, cleaning type, service level or guest category, season; empty means any) and a quantity formula: fixed per clean plus per occupant, with an optional every-n-nights condition.
- Resolution is deterministic: the most specific match wins, then explicit priority, then the latest effective date. Each expected line stores the rule version that produced it, so every number can be explained.
- Editing a standard creates a new version. Past expected values never change.
- Expected consumption is generated from room activity, meaning cleaning events derived from PMS data.
- Actual consumption is recorded in one of two modes, set per property:
  - **Per room:** on the cleaning task, pre-filled with the standard, so the attendant only changes exceptions.
  - **Per attendant or cart per shift:** stock issued to the attendant is compared with the sum of standards for the rooms that attendant cleaned.
- Reports work at the coarsest level actually recorded and say which level that is. Do not present per-room precision the data does not have.
- Variance is reported by room, floor, room type, attendant, department and period, with thresholds that raise alerts. Corrections need a reason code and are audited.
- The seeded demo standard must reproduce the PRD §6.2 example for a standard double room.

### 5.3 Procurement (PRD §7, §6.4)

- Flow: internal stock request or low-stock suggestion → purchase request → optional request for quotation and quote comparison → purchase order → goods receipt (partial allowed) → supplier invoice record → match.
- Approval policies are data: thresholds by amount, department and role, several levels, delegation during absence. They are enforced in the command, never only in the UI. A requester cannot approve their own request unless a policy says so.
- A receipt of stock items posts stock movements at the order price. A receipt of non-stock items posts cost entries. Invoice matching compares order, receipt and invoice within configurable tolerances and flags exceptions. It posts nothing to any general ledger.
- Price history comes from price lists and order lines. "Unusual increase" is a deterministic, configurable rule: a percentage against a trailing average.

### 5.4 Housekeeping (PRD §5, §24.1)

- The hotel may already run task assignment in OPERA or Leasy. Build in this order: consumption (5.2) first; then tasks, checklists, inspections and lost-and-found in a mode that can be switched off per property.
- Cleaning tasks are generated from PMS events: departure, stayover according to policy, VIP arrival, manual. One event produces at most one task.
- Room status shown in AIDEA mirrors the PMS. When an attendant marks a room clean, AIDEA records it and, under D10, shows the front office what to update. It does not push to the PMS.

### 5.5 Assets and maintenance (PRD §8, §24.2)

- Asset register with location, category, warranty, supplier, documents and a QR code carrying an opaque token. Scanning requires sign-in.
- A request becomes a work order with a state machine (new, assigned, in progress, on hold, done, verified, cancelled), priority, due time, labour entries, parts issued from stock, external costs and photos. A parts issue is a stock movement that carries the work-order id.
- Preventive schedules generate work orders ahead of time. Rerunning the generator creates no duplicates. Certificate and inspection expiries raise reminders.
- A room has a complete maintenance history. A fault reported from the housekeeping screen becomes a request linked to that room.

### 5.6 Cost ledger and metrics (PRD §3, §12)

- One append-only management cost ledger: amount, property, legal entity, department, cost centre, category, business date, optional location or room, source document.
- Recognition rule, to prevent double counting: stock items become cost when issued, consumed or written off. Non-stock purchases become cost on receipt. Purchasing spend is reported separately and labelled as spend.
- Labour and utility costs are not produced by Phase 1 modules. Allow monthly totals per department to be entered or imported, and mark them as imported wherever they appear.
- This is management reporting. It does not replace the hotel's accounting system (PRD §12).
- Every KPI is defined once in a metric registry: id, Croatian and English name, formula, grain, sources, definition text. Dashboards, reports and exports read from the registry. A later AI assistant will too (PRD §22.1 depends on this).
- Occupancy, rooms sold, room revenue, ADR and RevPAR come from the PMS's own daily figures so they match what managers see in OPERA. Where AIDEA can also compute a figure, show the difference instead of silently preferring one.
- A dashboard tile shows value, period, comparison, as-of time, source, and a drill-down whose rows sum to the value. GOPPAR and profit tiles appear only when a human has declared the cost data for the period complete.
- A data source counts as validated when a human signs off a reconciliation report for it. Unvalidated sources carry a visible badge (PRD §27, "using validated data").

## 6. Integrations

### 6.1 Framework (PRD §23.5, §29.1)

Build once, in Core, for every external system:

- Connections with type, scope, encrypted credentials and declared capabilities.
- Inbound events stored raw before processing, each with a dedupe key.
- Retries with backoff, a dead-letter queue and manual replay from the UI.
- Checkpoints, so an interrupted sync resumes where it stopped.
- A sync log, and reconciliation jobs that compare counts and totals with the source.
- A health dashboard and alerts on failure or staleness.

### 6.2 PMS adapter

One interface in `packages/hotel`. Each adapter declares its capabilities, for example: reads room status, emits change events, provides daily statistics, can write room status. Implementations, in build order:

1. **Simulator.** Deterministic and seeded. Generates a year of history, replays a day quickly, and has switches for duplicates, out-of-order delivery, timeouts and gaps. It is the development and test PMS and the data source for the demo tenant.
2. **File import.** CSV and XLSX for rooms, daily statistics and revenue by department. This is the guaranteed fallback for any PMS.
3. **OPERA Cloud.** Skeleton only until credentials and documentation arrive.
4. **Leasy.** Nothing until discovery says what it is and how it exports data.

### 6.3 OPERA notes

Treat these as leads to verify, not as a specification to code against.

- OPERA Cloud is integrated through the Oracle Hospitality Integration Platform (OHIP): REST APIs, plus business events for change detection, which can be polled or streamed. The hotel has to configure which events are sent to an external system. Oracle's guidance warns that bulk extraction through the REST APIs can affect hotel operations, so plan on events plus rate-limited reconciliation.
- OPERA 5 on-premises has different, older interfaces, and what is available depends on version and licences. Confirm in discovery (PRD §30 Q3 and Q17).
- Do not write endpoint paths, payload shapes or auth flows from memory. When the humans supply official documentation or a sandbox, write `docs/integrations/opera.md` with the field mapping first, then the adapter.

### 6.4 Default data ownership until discovery says otherwise

| Data | Owner | What AIDEA does |
|---|---|---|
| Reservations, stays, guests, folios, payments | PMS | Reads the minimum (4.5) |
| Room list and room types | PMS | Mirrors; adds the location tree and attributes |
| Room status | PMS | Mirrors; proposes updates to staff |
| Occupancy and revenue statistics | PMS | Mirrors per business date |
| Items, stock, suppliers, purchasing | AIDEA | Owns |
| Assets and work orders | AIDEA, unless Leasy already does this | Owns or mirrors |
| Cleaning tasks | Open question | Switchable mode (5.4) |
| General ledger, payroll | Accounting and payroll systems | Nothing in Phase 1 beyond imported totals |

## 7. Milestones

Work through these in order. Each milestone is split into vertical slices (schema, commands, screens, tests) that can be demonstrated on their own. "Done when" items are acceptance criteria: each one needs a test or a recorded demonstration.

Demo data used throughout: a tenant "Hotel Demo" with about 100 rooms in 4 room types, 6 departments, a central store plus floor pantries, about 300 items, 25 suppliers, 150 assets and 12 months of simulated PMS history. A second tenant exists only to prove isolation.

### M0. Foundation

**Build:** monorepo per D2. Lint, format, typecheck and test runners. CI. Local database. `.env.example`. One command, `pnpm verify`. App shell with sign-in screen, language switch and health endpoint. Docs skeleton (9.2). ADRs for D1 to D13. Claude Code project setup (9.3). `docs/FEATURE_CLASSIFICATION.md` listing every feature bullet in PRD §3 to §25 with its PRD reference, phase and classification `UNKNOWN`. A discovery kit in `docs/discovery/`: questions per department from PRD §30 and Appendix A, a data-request list, and a baseline sheet for the PRD §31 metrics.

**Done when:**
- A fresh clone reaches a running app using only the README.
- `pnpm verify` is green locally and in CI, and a deliberately introduced type error makes it fail.
- The humans have read the ADRs and the discovery kit.

### M1. Identity, tenancy, permissions, audit (PRD §2, §25, §29.2, §29.5)

**Build:** the hierarchy in 4.2. Users, memberships, roles, the permission catalogue and default roles. Sign-in, MFA, session list and revocation, login history. The request context and transaction wrapper from D6. RLS on every table. Audit triggers. Admin screens for organisation setup, users and roles. The staff sign-in ADR (4.5).

**Done when:**
- A test fails if any tenant table lacks RLS or a policy.
- A shared cross-tenant test helper exists and is applied to every command, query and route: a user of tenant A gets nothing from tenant B.
- A user scoped to one property cannot see a sibling property.
- A permission-matrix test covers the default roles.
- Every mutation produces an audit row with actor, before and after.
- MFA is enforced for administrative roles.

### M2. Platform services (PRD §3.3, §25, §29.1)

**Build:** approval engine (policies, levels, delegation, append-only decisions). Notifications in-app and by email, with per-user preferences. Alert-rule framework. Attachments on Storage with signed URLs and type and size checks. Job queue and worker. Outbox and dispatcher. Import framework with dry run, row-level errors and idempotent re-import. Export helper for CSV and XLSX. Document-number sequences. Reason codes. Complete hr and en message scaffolding.

**Done when:**
- A two-level approval runs end to end on a sample document, including delegation.
- Killing the worker mid-job leads to a retry with no duplicated side effect.
- An import dry run reports row errors, and importing the same file twice changes nothing the second time.

### M3. Integration framework and PMS read model (PRD §4.3, §23.1, §23.5, §28, §29.1)

**Build:** everything in 6.1. The PMS adapter interface, the simulator and the file-import adapter. Hotel read model: room types, rooms as Locations, room status with history, minimal reservations and stays, daily statistics (rooms available, sold, out of order, out of service, in-house guests, room revenue, revenue by department), business date. OPERA Cloud adapter skeleton and `docs/integrations/opera.md`. Seed "Hotel Demo" from the simulator.

**Done when:**
- Delivering the same events twice, or out of order, leaves the read model identical. Tests use the simulator's failure switches.
- A sync killed halfway resumes from its checkpoint.
- A failing connection appears on the health dashboard and raises an alert within one polling interval.
- The reconciliation report matches the simulator's ground truth for every day of seeded history.
- No adapter contains a vendor endpoint or payload that was not taken from supplied documentation.

### M4. Catalogue and inventory (PRD §6.1)

**Build:** items, categories, units and conversions, barcodes. Stores and locations. Min and max levels. The ledger and projection from 5.1. Receipts, issues, transfers, adjustments, write-offs, supplier returns. Lots and expiry. Stock counts. Valuation. Movement history. Low-stock alerts. Item and opening-stock import.

**Done when:**
- Property-based tests hold for random movement sequences: balances equal the fold of the ledger, and valuation matches a reference implementation.
- Parallel issues never oversell a location that refuses negative stock.
- An attempt to update or delete a ledger row fails.
- The rebuild command reproduces balances exactly.
- A stock count runs end to end and posts its adjustments.
- 2,000 items import from CSV with a dry run first.

### M5. Procurement and suppliers (PRD §7, §6.4)

**Build:** suppliers with terms, documents and expiry reminders. Price lists and price history. Internal stock requests and replenishment suggestions. Purchase requests, quotations and comparison, purchase orders with PDF in Croatian and email dispatch. Goods receipt with partial deliveries. Supplier invoice records and matching. Returns and claims. Procurement analytics (PRD §7.3).

**Done when:**
- One scripted flow passes end to end: low stock → suggestion → request → two-level approval by amount → order sent → partial receipt → second receipt → invoice matched.
- Approval limits hold when the UI is bypassed.
- A price outside tolerance is flagged at matching, and an unusual increase is flagged in price history.
- Spend by supplier, product, department and property equals the sum of the source documents.

### M6. Housekeeping and room consumption (PRD §5, §6.2, §6.3, §24.1, §29.4)

**Build:** standards and resolution per 5.2. Expected consumption from PMS events. Both recording modes. Variance reports and alerts. Cost per occupied room and per guest. Then, switchable per property: task generation, assignment by floor, zone or workload, checklists by room type, inspections and rework, photos, issue reporting, lost-and-found. The `/m` housekeeping screens with an offline queue.

**Done when:**
- A simulated day creates exactly one checkout task per departure, including when events are replayed.
- The seeded standard yields the PRD §6.2 quantities for a standard double room with two occupants.
- Changing a standard creates a new version and leaves past expected values untouched.
- On a phone-sized viewport, an attendant completes a room whose consumption equals the standard in three taps or fewer.
- Five rooms completed with the network off sync once it returns, with no duplicates.
- Cost per occupied room reconciles to the stock ledger.
- A manual correction without a reason code is refused, and an accepted one appears in the audit log.

### M7. Assets and maintenance (PRD §8, §24.2)

**Build:** asset register, import and QR labels. Requests and work orders per 5.5. Parts from stock, labour, external costs. Preventive schedules, checklists, calendar. Overdue and expiry alerts. Room and asset history. The `/m` maintenance screens with camera QR scanning.

**Done when:**
- Scanning a QR code on a phone opens the asset and lets the user report a fault that becomes a work order.
- Issuing a part reduces stock and adds its cost to the work order; work-order cost equals labour plus parts plus external.
- Running the preventive generator twice creates no duplicates.
- A fault reported from housekeeping appears in the room's maintenance history.

### M8. Cost ledger, budgets, executive dashboard (PRD §3, §12, §24.3)

**Build:** the cost ledger and recognition rule from 5.6. Cost centres. Budgets per property, department, category and month. Actual against budget. Imported totals for labour and utilities. The metric registry and a definitions page generated from it. The executive dashboard, responsive for phones. Alerts centre. Scheduled reports by email as PDF and XLSX.

Phase 1 tiles: revenue today, month to date and year to date; occupancy; rooms available, occupied, out of order and out of service; ADR; RevPAR; in-house guests; revenue by department; expenses by department; inventory value; consumable cost per occupied room; outstanding purchase orders and supplier invoices; open and overdue work orders.

Phase 1 alerts: stock below minimum, unusual consumption or cost variance, budget threshold exceeded, pending purchase approvals, overdue maintenance, upcoming certificate, contract or service expiry, integration failure.

**Done when:**
- For every metric, an automated test checks that the drill-down rows sum to the tile.
- PMS-sourced KPIs equal the simulator's ground truth.
- A tile whose source is missing or stale says so and shows no number.
- The dashboard and list pages meet the budgets in section 8 on 12 months of seeded data.

### M9. Pilot hardening (PRD §25, §29, §31)

**Build and prove:**
- A security review against a written checklist, with findings fixed or accepted by a human.
- A dependency audit.
- A backup and restore drill, performed and documented.
- A load test at realistic volumes.
- Structured logs, error tracking, uptime checks and integration-health monitoring.
- Data export, retention settings and a deletion routine for guest data.
- An onboarding runbook, exercised with the client's real rooms, items, suppliers, assets and opening stock.
- Acceptance scripts per role, in Croatian.
- Instrumentation for the PRD §31 metrics against the baseline sheet.
- The real PMS path: the OPERA adapter if discovery has produced access, otherwise the file-import path proven with the client's real exports.

## 8. Quality bar

- `pnpm verify` runs lint, typecheck, unit tests, database tests and the module-boundary check. CI runs the same command plus Playwright.
- Tests that must exist and stay green: RLS coverage, cross-tenant access, append-only enforcement, ledger property tests, idempotent replay, the permission matrix for default roles, metric reconciliation.
- Database tests run against a real Postgres with the migrations applied. No mocked database.
- Back office: desktop-first, keyboard-friendly, dense tables with filters, and CSV or XLSX export on every list. Staff live in spreadsheets today; export builds trust.
- `/m`: phone-first, large touch targets, almost no typing, usable on a low-end Android and on bad Wi-Fi. Staff may not read Croatian well, so favour icons and short labels, and keep the language per user.
- Every screen has loading, empty, error and no-permission states.
- No string literals in components. Croatian formats for dates, numbers and currency under the hr locale.
- Accessibility: WCAG AA for the back office.
- Performance on 12 months of seeded data: dashboard and list pages under 2 seconds at the 95th percentile. Completing a room in `/m` feels instant because it is optimistic and queued.
- A slice is done when its acceptance criteria are met and demonstrated, verify is green, permissions and audit are covered, hr and en strings exist, the docs are updated, and no TODO exists without an entry in `docs/OPEN_QUESTIONS.md` or `docs/PROGRESS.md`.

## 9. Working protocol

### 9.1 The session loop

State lives in the repository, not in the conversation. Expect each slice to start in a fresh session.

1. **Orient.** Read `docs/PROGRESS.md`, the milestone block in this guide, sections 4 and 5, and the PRD sections the milestone cites. Do not reread the whole PRD.
2. **Plan.** Write `docs/plans/M<n>-<slice>.md`: schema changes, commands and queries, screens, permissions, events, tests and the order of work. List your assumptions. Wait for approval before writing code that touches schema, permissions, money or stock logic.
3. **Build** the slice end to end: schema, commands, screens, tests.
4. **Verify.** Run `pnpm verify` and the slice's acceptance checks. Never report a result you did not produce in this session.
5. **Record.** Update `docs/PROGRESS.md`, the roadmap checkboxes, decisions, open questions and the demo script.
6. **Commit** in small conventional commits on a milestone branch. Open a pull request per slice. Never push to `main` and never force-push.
7. **Review.** Before a milestone closes, have it reviewed by a session or subagent that did not write it (section 12), and fix what it finds.

### 9.2 Documents you maintain

| File | Purpose |
|---|---|
| `CLAUDE.md` | Short, loaded every session (9.3) |
| `docs/ARCHITECTURE.md` | How the system is put together, kept current |
| `docs/DOMAIN_MODEL.md` | Entities and relationships, with diagrams |
| `docs/DECISIONS.md` and `docs/adr/` | Decisions with date, reason and who agreed |
| `docs/ROADMAP.md` | Milestones and slices as checkboxes |
| `docs/PROGRESS.md` | Per session: done, not done, known issues, next |
| `docs/OPEN_QUESTIONS.md` | Questions for humans and for the hotel, with status |
| `docs/FEATURE_CLASSIFICATION.md` | The PRD §28 matrix |
| `docs/METRICS.md` | Generated from the metric registry |
| `docs/integrations/` | One mapping document per external system |
| `docs/plans/`, `docs/demo/` | Slice plans and demo scripts |

`docs/PRD.md` and this guide are read-only for you. Propose changes to them; do not make them.

### 9.3 Claude Code project setup (part of M0)

- `CLAUDE.md` at the root, under 200 lines: the commands (install, dev, verify, run one test file, migrate, reset database, seed, generate types), the package map, a short form of sections 4 and 10, and where the docs live. Do not import this guide into it; it would load in every session.
- `.claude/rules/` with path-scoped rule files for areas that have their own rules: migrations, inventory posting, integrations, UI and i18n.
- Enforcement for rules with no exceptions: a permission deny rule for reading `.env` files, a hook that blocks edits to existing migration files, and a Stop hook that runs the typecheck.
- A read-only reviewer subagent, limited to read and search tools, whose instructions are the review prompt in section 12.
- Check the current Claude Code documentation for the exact file formats before writing any of these. Do not guess the schema.

### 9.4 Reporting

End every session with:

- **Done:** what now works, by acceptance criterion.
- **Not done:** what was planned and is missing, and why.
- **Evidence:** the commands you ran and their output.
- **Decisions and assumptions** made in the session.
- **Questions** for the humans.
- **Next:** the first step of the next session.

Report failures as plainly as successes. A slice with a failing check is not done.

### 9.5 When to stop and ask

Stop for:

- A business rule whose answer changes the data model.
- Anything listed in PRD §30 or Appendix A.
- A change to a decision in section 3.
- A destructive migration.
- A dependency that costs money, has an unusual licence or moves data outside the EU.
- Any need for real credentials or real hotel data.
- Work that belongs to a later milestone.
- A test you can only make pass by weakening it.

Do not stop for naming, file layout or routine library usage. Decide, note it in the plan and carry on.

## 10. Never

- Never invent a vendor's endpoints, payloads or credentials.
- Never weaken, skip or delete a failing test to get a green run, and never call work done while a check fails.
- Never use the service-role key or bypass RLS on a request path.
- Never write to the PMS in Phase 1.
- Never store card data or guest identity documents.
- Never state legal or regulatory compliance in the UI or the docs.
- Never commit or log secrets.
- Never show a fabricated or placeholder number outside the demo tenant.
- Never edit a migration that has been applied; add a new one.
- Never hard-code tax rates, currencies or one hotel's values, and never put a Croatia-only assumption in Core.
- Never let Core import Hotel.
- Never build a later-phase feature because you happen to be nearby.

## 11. After Phase 1

Do not build any of this now. When a later phase starts, the first session produces a milestone plan in the format of section 7 and the humans approve it.

- **Phase 2 (PRD §27):** workforce, F&B with recipes, shared POS, linen, guest CRM, documents, revenue intelligence, energy, native mobile apps if the PWA proves insufficient, a public REST API and webhooks. Recipes plug into the expected-consumption engine. Linen reuses stock locations and movements.
- **POS and fiscalisation:** an offline sale is never treated as fiscalised until the confirmation arrives (PRD §29.4). Validate the Croatian rules in force at that time before scoping.
- **Phase 3 (PRD §22):** the assistant answers through the metric registry and the query layer under the asking user's permissions, and every answer states period, source and definition. Anything that spends money, changes a reservation, refunds, changes a price or alters a financial record goes through the approval engine (PRD §22.3).

## 12. Prompts for the humans to paste

**Kickoff (first session)**

```text
Read docs/PRD.md and docs/BUILD_GUIDE.md completely before anything else. Write no application code until I say so.

Then give me:
1. In at most 30 lines: what Phase 1 delivers, what is deliberately left out, and the three biggest risks you see.
2. Every decision in BUILD_GUIDE section 3 you would change, each with a concrete alternative and what it costs. If you would change none, say so.
3. The questions you need answered before M0, most blocking first, at most ten. Skip anything already listed for the hotel in Appendix A.

After I answer, carry out milestone M0 only, following the working protocol in section 9.
```

**Start a slice**

```text
We are starting M<n> (<name>), slice <k>: <one-line description>.

Follow section 9.1 of docs/BUILD_GUIDE.md. First check docs/FEATURE_CLASSIFICATION.md for anything in this slice marked EXISTING or UNKNOWN and tell me before planning around it.

Write the plan to docs/plans/M<n>-<slice>.md and stop for my approval.

After approval, build the slice end to end. Be ambitious about completeness inside the slice: empty, error and no-permission states, hr and en strings, exports, audit, tests. Build nothing outside the slice.

Finish with the report from section 9.4, including the commands you ran and their output.
```

**Resume**

```text
Read docs/PROGRESS.md and continue M<n> from "Next". Run git status and pnpm verify first, then tell me in five lines what state the branch is in and what you are about to do.
```

**Independent review (fresh session)**

```text
You did not write this code. Review the M<n> work on branch <branch> against (a) the M<n> "Done when" list and (b) sections 4 and 10 of docs/BUILD_GUIDE.md.

Look hardest at: tenant and property isolation on every new table, command, query and route; permission checks on every mutation; atomicity and idempotency of stock, cost and approval postings; anything that updates or deletes an append-only table; numbers that cannot be traced to source rows; tests that were weakened or skipped.

Report findings ranked by severity, each with file, line and a concrete failing scenario. Change nothing.
```

**Discovery answers arrived**

```text
The hotel has answered some discovery questions; the answers are below. Update docs/OPEN_QUESTIONS.md and docs/FEATURE_CLASSIFICATION.md. Then tell me which decisions in section 3, which ADRs and which milestone scopes these answers change, and propose the edits. Change no code yet.

<paste answers>
```

## Appendix A. Open questions for the hotel

Seed `docs/OPEN_QUESTIONS.md` with all seventeen questions in PRD §30, plus these:

1. What is Leasy at this hotel: vendor, modules in use, who uses it, and what it can export?
2. Who administers OPERA at the hotel or at the group, and can they enable integrations, events or scheduled exports for us?
3. Which daily OPERA reports do the managers trust today? Those figures are the reconciliation target.
4. How do attendants get their room lists now, and who assigns them?
5. Are room consumables issued per room, per cart or per floor today, and who records it?
6. Do operational staff have personal phones they may use, shared devices, or neither? How is the Wi-Fi on the floors and in the basement stores?
7. Which languages do housekeeping and maintenance staff read?
8. Which valuation method and cost-centre structure does the accountant use, and when does the fiscal year start?
9. Who approves purchases today, and up to which amounts?
10. Are barcodes used on stock items, and are there scanners?
