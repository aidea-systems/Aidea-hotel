# Roadmap

Phase 1 is milestones M0 to M9, worked in order (`BUILD_GUIDE.md` section 7). Each milestone is split into vertical slices: schema, commands, screens and tests that can be demonstrated on their own. One slice per session, each with an approved plan in `plans/`.

A box is ticked only when the slice's acceptance criteria are demonstrated and `pnpm verify` is green. The slice lists for M1 to M9 are a proposal: the first session of each milestone confirms or changes them with the humans.

## M0. Foundation

- [x] Repository, monorepo layout (D2), TypeScript strict, lint, format, unit-test and e2e runners
- [x] Module-boundary check in lint and in `pnpm check:boundaries`
- [x] App shell: sign-in screen, language switch (hr, en), health endpoint, error, not-found and loading states
- [x] Worker lifecycle skeleton
- [x] Docs skeleton, ADRs for D1 to D13, feature classification, open questions, discovery kit
- [x] Claude Code project setup: `CLAUDE.md`, path-scoped rules, deny rule, hooks, reviewer subagent
- [ ] Local database running and `pnpm verify` green locally (blocked: Docker is not installed, see `OPEN_QUESTIONS.md` H2)
- [ ] `pnpm verify` green in CI (blocked: no GitHub remote yet, H3)
- [ ] The humans have read the ADRs and the discovery kit

## M1. Identity, tenancy, permissions, audit

- [ ] 1. Tenancy schema (organisation, legal entity, property, department, location tree), the request context and transaction wrapper under the non-owner role (D6), the uniform RLS policy, and the test that fails when a tenant table lacks RLS or a policy
- [ ] 2. Users, memberships, roles, the permission catalogue, `authorize()`, default roles from PRD §2, permission-matrix test, shared cross-tenant test helper
- [ ] 3. Audit triggers on every master and transactional table
- [ ] 4. Sign-in with Supabase Auth, MFA for administrative roles, session list and revocation, login history
- [ ] 5. Admin screens: organisation setup, users, roles
- [ ] 6. Staff sign-in ADR for shared devices (decision only; nothing built before a human decides)

## M2. Platform services

- [ ] 1. Job queue and worker, outbox and dispatcher (kill-the-worker test)
- [ ] 2. Approval engine: policies, levels, delegation, append-only decisions
- [ ] 3. Notifications (in-app, email, preferences) and the alert-rule framework
- [ ] 4. Attachments on Storage with signed URLs, type and size checks
- [ ] 5. Import framework (dry run, row errors, idempotent re-import) and CSV/XLSX export helper
- [ ] 6. Document-number sequences, reason codes, complete hr and en message scaffolding

## M3. Integration framework and PMS read model

- [ ] 1. Integration framework in Core: connections, raw inbound events with dedupe, retries, dead-letter queue, replay, checkpoints, sync log
- [ ] 2. PMS adapter interface and the deterministic simulator with its failure switches
- [ ] 3. Hotel read model: room types, rooms as Locations, room status with history, minimal reservations and stays, daily statistics, business date
- [ ] 4. File-import adapter (CSV, XLSX) for rooms, daily statistics, revenue by department
- [ ] 5. Reconciliation jobs and report, health dashboard, failure and staleness alerts
- [ ] 6. OPERA Cloud adapter skeleton and `integrations/opera.md` (from supplied documentation only); seed "Hotel Demo" from the simulator

## M4. Catalogue and inventory

- [ ] 1. Items, categories, units and conversions, barcodes; stores and locations; min and max levels
- [ ] 2. Stock ledger and balance projection, receipts and issues, weighted-average valuation, rebuild command, property-based and parallel tests
- [ ] 3. Transfers, adjustments, write-offs, supplier returns, lots and expiry
- [ ] 4. Stock counts end to end
- [ ] 5. Movement history, low-stock alerts
- [ ] 6. Item and opening-stock import (2,000 items, dry run first)

## M5. Procurement and suppliers

- [ ] 1. Suppliers with terms, documents and expiry reminders; price lists and price history
- [ ] 2. Internal stock requests and replenishment suggestions
- [ ] 3. Purchase requests with approval policies by amount, department and role
- [ ] 4. Requests for quotation and quote comparison
- [ ] 5. Purchase orders: PDF in Croatian, email dispatch
- [ ] 6. Goods receipt with partial deliveries
- [ ] 7. Supplier invoice records, matching with tolerances, returns and claims
- [ ] 8. Procurement analytics, unusual-increase rule

## M6. Housekeeping and room consumption

- [ ] 1. Consumption standards: versioned rules, deterministic resolution, the PRD §6.2 demo standard
- [ ] 2. Expected consumption from PMS cleaning events
- [ ] 3. Actual consumption in both recording modes; variance reports and alerts; cost per occupied room and per guest
- [ ] 4. Cleaning tasks (switchable per property): generation from PMS events, assignment by floor, zone or workload
- [ ] 5. Checklists by room type, inspections and rework, photos, issue reporting, lost and found
- [ ] 6. `/m` housekeeping screens with the offline queue

## M7. Assets and maintenance

- [ ] 1. Asset register, import, QR labels
- [ ] 2. Requests and work orders with the state machine
- [ ] 3. Parts from stock, labour, external costs
- [ ] 4. Preventive schedules, checklists, calendar (idempotent generator)
- [ ] 5. Overdue and expiry alerts; room and asset history
- [ ] 6. `/m` maintenance screens with camera QR scanning

## M8. Cost ledger, budgets, executive dashboard

- [ ] 1. Cost ledger, recognition rule, cost centres
- [ ] 2. Budgets, actual against budget, imported labour and utility totals
- [ ] 3. Metric registry and the generated definitions page (`METRICS.md`)
- [ ] 4. Executive dashboard with the Phase 1 tiles, drill-downs that sum to the tile
- [ ] 5. Alerts centre with the Phase 1 alerts
- [ ] 6. Scheduled reports by email as PDF and XLSX

## M9. Pilot hardening

- [ ] Security review against a written checklist
- [ ] Dependency audit
- [ ] Backup and restore drill, performed and documented
- [ ] Load test at realistic volumes
- [ ] Structured logs, error tracking, uptime checks, integration-health monitoring
- [ ] Data export, retention settings, deletion routine for guest data
- [ ] Onboarding runbook exercised with the client's real data
- [ ] Acceptance scripts per role, in Croatian
- [ ] Instrumentation for the PRD §31 metrics against the baseline sheet
- [ ] The real PMS path: OPERA adapter if discovery produced access, otherwise file import proven with the client's real exports

## After Phase 1

Not planned here. When a later phase starts, its first session produces a milestone plan in this format and the humans approve it (`BUILD_GUIDE.md` section 11).
