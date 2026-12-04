# Feature classification (PRD §28 matrix)

Every feature bullet in `docs/PRD.md` §3 to §25, one row each, with the phase the build guide puts it in and its
classification for the pilot hotel. Checked before each milestone (build guide §2).

**Status on 2026-12-04:** every row is `UNKNOWN`. Discovery (PRD §27 Phase 0, `docs/discovery/`) has not produced answers yet.

## Classification labels (PRD §28)

| Label | Meaning |
|---|---|
| `UNKNOWN` | Not assessed yet. Not a PRD label; it is the starting value for every row. |
| `EXISTING` | The client's current system already supports the required workflow. |
| `INTEGRATION` | AIDEA should retrieve or exchange data with the existing system. |
| `EXTENSION` | AIDEA should add capabilities around an existing workflow. |
| `NEW` | AIDEA should provide a new capability not currently available to the client. |
| `REPLACEMENT CANDIDATE` | AIDEA may eventually replace the existing workflow after validation. |

**Rule (build guide §2):** if a feature is marked `EXISTING` for this client, do not build it. Build the read path from
the existing system instead and tell the humans. A Phase 1 row that is still `UNKNOWN` when its milestone starts must be
raised with the humans before the slice is planned around it.

## Phase values

| Phase | Meaning |
|---|---|
| `P1` | Built in Phase 1. The note names the milestone (M0 to M9) and any limit on what is built. |
| `Seam` | On the build guide §2 "leave a seam, build nothing" list. The data model must not block it; no tables, screens, flags or stubs. The note gives the later phase where the guide or PRD names one. |
| `Out` | Out of scope until a human approves it in writing (build guide §2). |
| `P2` | A later-phase item that is not itself on the seam list; Phase 2 (PRD §27, build guide §11). |
| `P3` | As above, Phase 3. |

Phases were derived per bullet from build guide §2, the milestone blocks in §7 and §11. Where the guide does not
mention a bullet, the note says **Inferred** and a human should confirm it.

## How to update a row

1. Change `classification` only on evidence: a discovery answer, a document from the hotel, or a human decision.
2. Put the evidence in `notes`: who decided or answered, the date, and the question id in `docs/OPEN_QUESTIONS.md`
   (for example `EXISTING — housekeeping manager, 2027-01-14, A4`).
3. Change `phase` only with a human's agreement, and record it in `docs/DECISIONS.md`.
4. Do not renumber refs. They are stable ids (`<PRD subsection>-<bullet number in PRD order>`) used by plans and reviews.
5. If the PRD changes, regenerate the bullet list and carry the classifications over by ref.

## §3 Executive Dashboard

### 3.1 Key performance indicators

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `3.1-01` | Total revenue today, month-to-date, and year-to-date. | §3.1 | `P1` | `UNKNOWN` | M8 tile; the PMS's own daily figure, read in M3 (guide 5.6). |
| `3.1-02` | Operating expenses. | §3.1 | `P1` | `UNKNOWN` | M8, from the cost ledger. Inferred from the 'expenses by department' tile; incomplete unless labour and utility totals are imported. |
| `3.1-03` | Operating profit and EBITDA, where data is available. | §3.1 | `P1` | `UNKNOWN` | Conditional: shown only when a human has declared the period's cost data complete (guide 5.6). Not in the M8 tile list. EBITDA needs accounting data AIDEA does not hold in Phase 1. |
| `3.1-04` | Occupancy percentage. | §3.1 | `P1` | `UNKNOWN` | M8 tile; the PMS's own daily figure, read in M3 (guide 5.6). |
| `3.1-05` | Available, occupied, out-of-order, and out-of-service rooms. | §3.1 | `P1` | `UNKNOWN` | M8 tile; the PMS's own daily figure, read in M3 (guide 5.6). |
| `3.1-06` | ADR (Average Daily Rate). | §3.1 | `P1` | `UNKNOWN` | M8 tile; the PMS's own daily figure, read in M3 (guide 5.6). |
| `3.1-07` | RevPAR (Revenue per Available Room). | §3.1 | `P1` | `UNKNOWN` | M8 tile; the PMS's own daily figure, read in M3 (guide 5.6). |
| `3.1-08` | GOPPAR (Gross Operating Profit per Available Room). | §3.1 | `P1` | `UNKNOWN` | Conditional: shown only when a human has declared the period's cost data complete (guide 5.6). Not in the M8 tile list. |
| `3.1-09` | Number of in-house guests. | §3.1 | `P1` | `UNKNOWN` | M8 tile; the PMS's own daily figure, read in M3 (guide 5.6). |
| `3.1-10` | Average length of stay. | §3.1 | `P2` | `UNKNOWN` | Not in the M8 tile list. Revenue intelligence; Phase 2 per guide §11. Inferred. |
| `3.1-11` | Average guest spend. | §3.1 | `P2` | `UNKNOWN` | Not in the M8 tile list; needs folio data Phase 1 does not read (guide 4.5). Inferred. |
| `3.1-12` | Revenue by department. | §3.1 | `P1` | `UNKNOWN` | M8 tile; PMS revenue by department, read in M3. |
| `3.1-13` | Expenses by department. | §3.1 | `P1` | `UNKNOWN` | M8 tile; cost ledger. |
| `3.1-14` | Labour cost by department. | §3.1 | `P1` | `UNKNOWN` | M8; entered or imported monthly totals only, marked as imported (guide 5.6). No workforce module in Phase 1. |
| `3.1-15` | Inventory value. | §3.1 | `P1` | `UNKNOWN` | M8 tile; M4 valuation. |
| `3.1-16` | Energy and utility consumption. | §3.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. Phase 1 holds only imported monthly utility cost totals (guide 5.6, M8), no consumption quantities. |
| `3.1-17` | Outstanding purchase orders and supplier invoices. | §3.1 | `P1` | `UNKNOWN` | M8 tile; M5 documents. |
| `3.1-18` | Open maintenance work orders. | §3.1 | `P1` | `UNKNOWN` | M8 tile (open and overdue); M7 work orders. |
| `3.1-19` | Guest complaints and unresolved service requests. | §3.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. |

### 3.2 Dashboards and reports

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `3.2-01` | Daily, weekly, monthly, and annual performance. | §3.2 | `P1` | `UNKNOWN` | M8; tile periods and scheduled reports. |
| `3.2-02` | Current period versus previous period. | §3.2 | `P1` | `UNKNOWN` | M8; every tile carries a comparison (guide 5.6). |
| `3.2-03` | Actual versus budget. | §3.2 | `P1` | `UNKNOWN` | M8 budgets. |
| `3.2-04` | Revenue and cost trends. | §3.2 | `P1` | `UNKNOWN` | M8. Inferred: trends are not named in the M8 block. |
| `3.2-05` | Department profitability. | §3.2 | `P1` | `UNKNOWN` | Conditional: shown only when a human has declared the period's cost data complete (guide 5.6). Not in the M8 tile list. Inferred. |
| `3.2-06` | Room-type profitability. | §3.2 | `P2` | `UNKNOWN` | Needs revenue by room type and cost allocation, neither in Phase 1. Inferred. |
| `3.2-07` | Sales-channel performance. | §3.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; Phase 2 per guide §11. |
| `3.2-08` | Property-to-property comparisons. | §3.2 | `P3` | `UNKNOWN` | Multi-property intelligence is Phase 3 in PRD §27; the pilot is one property. The data model supports many properties from M1. Inferred. |
| `3.2-09` | Forecast versus actual performance. | §3.2 | `P3` | `UNKNOWN` | Forecasting is on the seam list (guide §2); Phase 3 per PRD §27. |

### 3.3 Alerts and notifications

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `3.3-01` | Inventory below minimum stock. | §3.3 | `P1` | `UNKNOWN` | M4 low-stock alert; listed as a Phase 1 alert in M8. |
| `3.3-02` | Unusual consumption or cost variance. | §3.3 | `P1` | `UNKNOWN` | M6 variance thresholds; listed as a Phase 1 alert in M8. Deterministic rules, no AI. |
| `3.3-03` | Budget threshold exceeded. | §3.3 | `P1` | `UNKNOWN` | M8 alert. |
| `3.3-04` | Pending purchase approvals. | §3.3 | `P1` | `UNKNOWN` | M5; listed as a Phase 1 alert in M8. |
| `3.3-05` | Overdue maintenance tasks. | §3.3 | `P1` | `UNKNOWN` | M7; listed as a Phase 1 alert in M8. |
| `3.3-06` | Unresolved guest complaints. | §3.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. |
| `3.3-07` | Upcoming certificate, contract, or service expiry. | §3.3 | `P1` | `UNKNOWN` | M5 supplier document expiry, M7 certificate and inspection expiry; listed as a Phase 1 alert in M8. |
| `3.3-08` | Unusual energy or water consumption. | §3.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `3.3-09` | Integration or synchronization failures. | §3.3 | `P1` | `UNKNOWN` | M3 health alerts; listed as a Phase 1 alert in M8. |

## §4 Property Management System (PMS) and Front Office

### 4.1 Reservations

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `4.1-01` | Create, edit, cancel, and manage reservations. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-02` | Individual, group, corporate, and agency reservations. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-03` | Walk-in reservations. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-04` | Waiting lists. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-05` | Reservation amendments and room changes. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-06` | Room assignment. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-07` | Availability and rate-plan views. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-08` | Deposits and prepayments. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-09` | Special requests and guest preferences. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-10` | Reservation notes and history. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-11` | Cancellation and no-show tracking. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-12` | Overbooking controls. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-13` | Booking-source attribution. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-14` | Reservation confirmations and notifications. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |
| `4.1-15` | Channel-manager and OTA integrations, where supported. | §4.1 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). The PMS owns reservations; AIDEA only reads the minimum in M3 (guide 4.5, 6.4). |

### 4.2 Front desk

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `4.2-01` | Check-in and check-out. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-02` | Express check-in and check-out. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-03` | Early check-in and late check-out. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-04` | Walk-in guest registration. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-05` | Room assignment and reassignment. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-06` | Room upgrades. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-07` | Guest and occupant management. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-08` | Key-card or digital-key integration, where supported. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-09` | Guest document handling in accordance with applicable law. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). AIDEA never stores guest identity documents (guide §10). |
| `4.2-10` | Guest requests and service notes. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-11` | Deposit handling. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-12` | Night audit support. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |
| `4.2-13` | Reception task lists and shift handover. | §4.2 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Front desk stays in the PMS. |

### 4.3 Room management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `4.3-01` | Buildings, floors, room groups, and room types. | §4.3 | `P1` | `UNKNOWN` | M3; rooms and room types mirrored from the PMS, with AIDEA adding the location tree (M1 hierarchy, guide 6.4). |
| `4.3-02` | Room capacity and bed configuration. | §4.3 | `P1` | `UNKNOWN` | M3; mirrored room-type attributes. Inferred: the guide says 'room types' without listing attributes. |
| `4.3-03` | Room amenities and equipment. | §4.3 | `P1` | `UNKNOWN` | M3 for location attributes; equipment is registered as assets in M7. Inferred. |
| `4.3-04` | Room status and status history. | §4.3 | `P1` | `UNKNOWN` | M3; mirrors the PMS, never written back (D10). |
| `4.3-05` | Room blocking. | §4.3 | `Out` | `UNKNOWN` | A PMS function and a PMS write (D10, guide §2). |
| `4.3-06` | Out-of-order and out-of-service status. | §4.3 | `P1` | `UNKNOWN` | M3; mirrored read-only. AIDEA does not set these statuses in the PMS (D10). |
| `4.3-07` | Room inspection status. | §4.3 | `P1` | `UNKNOWN` | M6 inspections, in the switchable task mode. |
| `4.3-08` | Room-level maintenance history. | §4.3 | `P1` | `UNKNOWN` | M7. |
| `4.3-09` | Room-level inventory and consumption reporting. | §4.3 | `P1` | `UNKNOWN` | M6; reported at the coarsest level actually recorded (guide 5.2). |

### 4.4 Guest billing and folios

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `4.4-01` | Guest folios. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Folios, billing and payments are PMS-owned (guide 6.4). |
| `4.4-02` | Individual and group billing. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Folios, billing and payments are PMS-owned (guide 6.4). |
| `4.4-03` | Split and merged folios. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Folios, billing and payments are PMS-owned (guide 6.4). |
| `4.4-04` | Deposits and prepayments. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Folios, billing and payments are PMS-owned (guide 6.4). |
| `4.4-05` | Additional charges. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Folios, billing and payments are PMS-owned (guide 6.4). |
| `4.4-06` | Refunds and corrections. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Folios, billing and payments are PMS-owned (guide 6.4). |
| `4.4-07` | Multiple payment methods. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Card data is never stored (guide §10). |
| `4.4-08` | Charge-to-room transactions. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Folios, billing and payments are PMS-owned (guide 6.4). |
| `4.4-09` | City tax / tourist tax handling, as applicable. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Folios, billing and payments are PMS-owned (guide 6.4). |
| `4.4-10` | Invoice and fiscal-document integration. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Fiscalisation itself is a seam (guide §2). |
| `4.4-11` | Billing audit trail. | §4.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Folios, billing and payments are PMS-owned (guide 6.4). |

## §5 Housekeeping Management

### 5.1 Cleaning operations

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `5.1-01` | Automatically create cleaning tasks based on reservation and room-status events. | §5.1 | `P1` | `UNKNOWN` | M6; generated from PMS events, at most one task per event (guide 5.4). Switchable per property. |
| `5.1-02` | Checkout cleaning. | §5.1 | `P1` | `UNKNOWN` | M6, in the task mode that can be switched off per property (guide 5.4). |
| `5.1-03` | Stayover cleaning. | §5.1 | `P1` | `UNKNOWN` | M6, in the task mode that can be switched off per property (guide 5.4). |
| `5.1-04` | Deep cleaning. | §5.1 | `P1` | `UNKNOWN` | M6 as a manual task type. Inferred: the guide names departure, stayover, VIP arrival and manual. |
| `5.1-05` | VIP-room preparation. | §5.1 | `P1` | `UNKNOWN` | M6, in the task mode that can be switched off per property (guide 5.4). |
| `5.1-06` | Priority cleaning. | §5.1 | `P1` | `UNKNOWN` | M6. Inferred. |
| `5.1-07` | Scheduled cleaning. | §5.1 | `P1` | `UNKNOWN` | M6 as manual tasks; recurring schedules are not specified in the guide. Inferred. |
| `5.1-08` | Room inspection and approval. | §5.1 | `P1` | `UNKNOWN` | M6, in the task mode that can be switched off per property (guide 5.4). |
| `5.1-09` | Cleaning checklists by room type. | §5.1 | `P1` | `UNKNOWN` | M6, in the task mode that can be switched off per property (guide 5.4). |
| `5.1-10` | Record cleaning start and completion times. | §5.1 | `P1` | `UNKNOWN` | M6. Inferred. |
| `5.1-11` | Record the employee responsible. | §5.1 | `P1` | `UNKNOWN` | M6, in the task mode that can be switched off per property (guide 5.4). |
| `5.1-12` | Attach photos where appropriate. | §5.1 | `P1` | `UNKNOWN` | M6; uses M2 attachments. |
| `5.1-13` | Record failed inspections and rework. | §5.1 | `P1` | `UNKNOWN` | M6, in the task mode that can be switched off per property (guide 5.4). |
| `5.1-14` | Confirm room readiness for front desk. | §5.1 | `P1` | `UNKNOWN` | M6; AIDEA records it and shows the front office what to update in the PMS. No push to the PMS (D10). |

### 5.2 Staff and workload management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `5.2-01` | Assign rooms and tasks to employees. | §5.2 | `P1` | `UNKNOWN` | M6, in the task mode that can be switched off per property (guide 5.4). |
| `5.2-02` | Allocate tasks by floor, zone, or workload. | §5.2 | `P1` | `UNKNOWN` | M6, in the task mode that can be switched off per property (guide 5.4). |
| `5.2-03` | Track task progress. | §5.2 | `P1` | `UNKNOWN` | M6, in the task mode that can be switched off per property (guide 5.4). |
| `5.2-04` | Record delays and exceptions. | §5.2 | `P1` | `UNKNOWN` | M6. Inferred. |
| `5.2-05` | Reassign tasks. | §5.2 | `P1` | `UNKNOWN` | M6. Inferred. |
| `5.2-06` | Support mobile task execution. | §5.2 | `P1` | `UNKNOWN` | M6; PWA under /m (D9). |
| `5.2-07` | Support offline access where technically feasible. | §5.2 | `P1` | `UNKNOWN` | M6; offline queue with idempotent replay (D9, guide 4.3). |
| `5.2-08` | Provide supervisor overview and workload reporting. | §5.2 | `P1` | `UNKNOWN` | M6. Inferred. |

### 5.3 Lost and found

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `5.3-01` | Register found items. | §5.3 | `P1` | `UNKNOWN` | M6 lost-and-found, switchable per property (guide 5.4). |
| `5.3-02` | Attach item photos. | §5.3 | `P1` | `UNKNOWN` | M6 lost-and-found, switchable per property (guide 5.4). |
| `5.3-03` | Record location, date, time, and finder. | §5.3 | `P1` | `UNKNOWN` | M6 lost-and-found, switchable per property (guide 5.4). |
| `5.3-04` | Link an item to a room or guest when appropriate. | §5.3 | `P1` | `UNKNOWN` | M6; link to room, and to a reservation id at most. No guest names by default (guide 4.5). |
| `5.3-05` | Track storage location and item status. | §5.3 | `P1` | `UNKNOWN` | M6 lost-and-found, switchable per property (guide 5.4). |
| `5.3-06` | Record guest contact and return arrangements. | §5.3 | `P1` | `UNKNOWN` | M6, but guide 4.5 says no guest contact details are stored. Needs a human decision before this field is built. |
| `5.3-07` | Record collection, shipping, disposal, or donation. | §5.3 | `P1` | `UNKNOWN` | M6 lost-and-found, switchable per property (guide 5.4). |

## §6 Inventory and Consumption Management

### 6.1 Inventory management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `6.1-01` | Multiple warehouses and storage locations. | §6.1 | `P1` | `UNKNOWN` | M4; stores are Locations in the M1 tree. |
| `6.1-02` | Central warehouse and department-level stores. | §6.1 | `P1` | `UNKNOWN` | M4. |
| `6.1-03` | Product and item catalogue. | §6.1 | `P1` | `UNKNOWN` | M4. |
| `6.1-04` | Categories, units of measure, and barcodes. | §6.1 | `P1` | `UNKNOWN` | M4. |
| `6.1-05` | Minimum and maximum stock levels. | §6.1 | `P1` | `UNKNOWN` | M4; drives low-stock alerts and M5 replenishment suggestions. |
| `6.1-06` | On-hand, reserved, and available quantities. | §6.1 | `P1` | `UNKNOWN` | M4. |
| `6.1-07` | Stock receipts and issues. | §6.1 | `P1` | `UNKNOWN` | M4; purchase-order receipts arrive in M5. |
| `6.1-08` | Transfers between warehouses and departments. | §6.1 | `P1` | `UNKNOWN` | M4. |
| `6.1-09` | Stock adjustments. | §6.1 | `P1` | `UNKNOWN` | M4. |
| `6.1-10` | Stock counts and inventory reconciliation. | §6.1 | `P1` | `UNKNOWN` | M4. |
| `6.1-11` | Damaged, expired, and written-off goods. | §6.1 | `P1` | `UNKNOWN` | M4. |
| `6.1-12` | Supplier returns. | §6.1 | `P1` | `UNKNOWN` | M4. |
| `6.1-13` | Batch and lot tracking where required. | §6.1 | `P1` | `UNKNOWN` | M4; optional per item (guide 5.1). |
| `6.1-14` | Expiry-date tracking. | §6.1 | `P1` | `UNKNOWN` | M4; optional per item (guide 5.1). |
| `6.1-15` | Serial-number tracking for applicable assets. | §6.1 | `P1` | `UNKNOWN` | M7; serial numbers belong to assets, not to stock (guide 5.1). |
| `6.1-16` | Complete stock movement history. | §6.1 | `P1` | `UNKNOWN` | M4; the append-only stock ledger. |
| `6.1-17` | Inventory valuation. | §6.1 | `P1` | `UNKNOWN` | M4; weighted average cost per item per property (D11). |

### 6.2 Room consumption standards and normatives

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `6.2-01` | Room type. | §6.2 | `P1` | `UNKNOWN` | M6; a rule matcher in the standards engine (guide 5.2). |
| `6.2-02` | Number of occupants. | §6.2 | `P1` | `UNKNOWN` | M6; the per-occupant part of the quantity formula (guide 5.2). |
| `6.2-03` | Length of stay. | §6.2 | `P1` | `UNKNOWN` | M6; the every-n-nights condition (guide 5.2). |
| `6.2-04` | Cleaning type. | §6.2 | `P1` | `UNKNOWN` | M6; a rule matcher in the standards engine (guide 5.2). |
| `6.2-05` | Guest category or service level. | §6.2 | `P1` | `UNKNOWN` | M6; a rule matcher in the standards engine (guide 5.2). |
| `6.2-06` | VIP or special room setup. | §6.2 | `P1` | `UNKNOWN` | M6; service-level matcher fed by the PMS VIP or service-level flag (guide 4.5, 5.2). |
| `6.2-07` | Season or hotel policy, where relevant. | §6.2 | `P1` | `UNKNOWN` | M6; a rule matcher in the standards engine (guide 5.2). |

### 6.3 Consumption tracking and analysis

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `6.3-01` | Calculate expected consumption from room activity. | §6.3 | `P1` | `UNKNOWN` | M6; from cleaning events derived from PMS data (guide 5.2). |
| `6.3-02` | Record actual consumption by employee or task. | §6.3 | `P1` | `UNKNOWN` | M6; per room or per attendant/cart per shift, set per property (guide 5.2). |
| `6.3-03` | Compare actual and expected consumption. | §6.3 | `P1` | `UNKNOWN` | M6. |
| `6.3-04` | Track consumption by room, floor, room type, department, and period. | §6.3 | `P1` | `UNKNOWN` | M6. |
| `6.3-05` | Calculate consumable cost per occupied room and per guest. | §6.3 | `P1` | `UNKNOWN` | M6; also an M8 tile (cost per occupied room). |
| `6.3-06` | Identify unusual variances. | §6.3 | `P1` | `UNKNOWN` | M6; thresholds that raise alerts. Deterministic, no AI. |
| `6.3-07` | Forecast consumption using occupancy and reservation data. | §6.3 | `P3` | `UNKNOWN` | Forecasting is on the seam list (guide §2); Phase 3 per PRD §27. |
| `6.3-08` | Support manual corrections with reason codes and audit history. | §6.3 | `P1` | `UNKNOWN` | M6; reason codes come from M2, audit from M1. |

### 6.4 Replenishment

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `6.4-01` | Create internal stock requests. | §6.4 | `P1` | `UNKNOWN` | M5. |
| `6.4-02` | Suggest replenishment quantities. | §6.4 | `P1` | `UNKNOWN` | M5. |
| `6.4-03` | Trigger low-stock notifications. | §6.4 | `P1` | `UNKNOWN` | M4 low-stock alerts. |
| `6.4-04` | Generate draft purchase requests. | §6.4 | `P1` | `UNKNOWN` | M5. |
| `6.4-05` | Support approval before purchase. | §6.4 | `P1` | `UNKNOWN` | M5, on the M2 approval engine. |
| `6.4-06` | Track fulfilment of internal requests. | §6.4 | `P1` | `UNKNOWN` | M5. |

## §7 Procurement and Supplier Management

### 7.1 Supplier records

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `7.1-01` | Supplier profiles and contact details. | §7.1 | `P1` | `UNKNOWN` | M5. |
| `7.1-02` | Supplier categories. | §7.1 | `P1` | `UNKNOWN` | M5. |
| `7.1-03` | Contracts and commercial terms. | §7.1 | `P1` | `UNKNOWN` | M5; terms and attached documents with expiry reminders. A full contract module is a seam (guide §2). |
| `7.1-04` | Payment terms. | §7.1 | `P1` | `UNKNOWN` | M5. |
| `7.1-05` | Product catalogues and price lists. | §7.1 | `P1` | `UNKNOWN` | M5. |
| `7.1-06` | Historical prices. | §7.1 | `P1` | `UNKNOWN` | M5. |
| `7.1-07` | Order history. | §7.1 | `P1` | `UNKNOWN` | M5. |
| `7.1-08` | Delivery lead times. | §7.1 | `P1` | `UNKNOWN` | M5. Inferred. |
| `7.1-09` | Supplier ratings and performance notes. | §7.1 | `P1` | `UNKNOWN` | M5. Inferred. |
| `7.1-10` | Document and certificate records. | §7.1 | `P1` | `UNKNOWN` | M5; supplier documents with expiry reminders. |

### 7.2 Purchasing workflow

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `7.2-01` | Purchase requests. | §7.2 | `P1` | `UNKNOWN` | M5. |
| `7.2-02` | Purchase orders. | §7.2 | `P1` | `UNKNOWN` | M5. |
| `7.2-03` | Multi-level approval workflows. | §7.2 | `P1` | `UNKNOWN` | M5, on the M2 approval engine. |
| `7.2-04` | Approval limits by role, department, or amount. | §7.2 | `P1` | `UNKNOWN` | M5; policies are data and are enforced in the command (guide 5.3). |
| `7.2-05` | Request for quotation. | §7.2 | `P1` | `UNKNOWN` | M5. |
| `7.2-06` | Supplier quote comparison. | §7.2 | `P1` | `UNKNOWN` | M5. |
| `7.2-07` | Purchase order dispatch. | §7.2 | `P1` | `UNKNOWN` | M5; PDF in Croatian and email dispatch. |
| `7.2-08` | Delivery tracking. | §7.2 | `P1` | `UNKNOWN` | M5. |
| `7.2-09` | Goods receiving. | §7.2 | `P1` | `UNKNOWN` | M5. |
| `7.2-10` | Partial delivery handling. | §7.2 | `P1` | `UNKNOWN` | M5. |
| `7.2-11` | Ordered-versus-delivered comparison. | §7.2 | `P1` | `UNKNOWN` | M5. |
| `7.2-12` | Invoice matching support. | §7.2 | `P1` | `UNKNOWN` | M5; compares order, receipt and invoice within tolerances. Posts nothing to any general ledger (guide 5.3). |
| `7.2-13` | Returns and supplier claims. | §7.2 | `P1` | `UNKNOWN` | M5. |

### 7.3 Procurement analytics

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `7.3-01` | Price history and price changes. | §7.3 | `P1` | `UNKNOWN` | M5 procurement analytics. |
| `7.3-02` | Supplier price comparisons. | §7.3 | `P1` | `UNKNOWN` | M5 procurement analytics. |
| `7.3-03` | Spend by supplier, product, department, and property. | §7.3 | `P1` | `UNKNOWN` | M5 procurement analytics. |
| `7.3-04` | Budget versus actual purchasing. | §7.3 | `P1` | `UNKNOWN` | M5 analytics, but budgets arrive in M8, so this lands with M8. Inferred. |
| `7.3-05` | Supplier delivery performance. | §7.3 | `P1` | `UNKNOWN` | M5. Inferred. |
| `7.3-06` | Identification of unusual price increases. | §7.3 | `P1` | `UNKNOWN` | M5; deterministic rule, a percentage against a trailing average (guide 5.3). |
| `7.3-07` | Savings and purchasing trend reports. | §7.3 | `P1` | `UNKNOWN` | M5. Inferred. |

## §8 Maintenance and Facility Management

### 8.1 Asset register

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `8.1-01` | Register equipment, furniture, and technical assets. | §8.1 | `P1` | `UNKNOWN` | M7 asset register. |
| `8.1-02` | Asset category and description. | §8.1 | `P1` | `UNKNOWN` | M7 asset register. |
| `8.1-03` | Manufacturer, model, and serial number. | §8.1 | `P1` | `UNKNOWN` | M7 asset register. |
| `8.1-04` | Purchase date and purchase value. | §8.1 | `P1` | `UNKNOWN` | M7 asset register. |
| `8.1-05` | Supplier and warranty information. | §8.1 | `P1` | `UNKNOWN` | M7 asset register. |
| `8.1-06` | Assigned property and location. | §8.1 | `P1` | `UNKNOWN` | M7 asset register. |
| `8.1-07` | Responsible department. | §8.1 | `P1` | `UNKNOWN` | M7 asset register. |
| `8.1-08` | Asset status. | §8.1 | `P1` | `UNKNOWN` | M7 asset register. |
| `8.1-09` | Service and repair history. | §8.1 | `P1` | `UNKNOWN` | M7 asset register. |
| `8.1-10` | Useful life and depreciation data, where applicable. | §8.1 | `Out` | `UNKNOWN` | Depreciation is statutory accounting (guide §2, PRD §12). A useful-life field may be stored on the asset; nothing is calculated. Inferred; humans to confirm. |

### 8.2 Maintenance operations

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `8.2-01` | Create maintenance requests. | §8.2 | `P1` | `UNKNOWN` | M7; also from the housekeeping screen (M6 issue reporting). |
| `8.2-02` | Create and assign work orders. | §8.2 | `P1` | `UNKNOWN` | M7. |
| `8.2-03` | Set priority and due date. | §8.2 | `P1` | `UNKNOWN` | M7. |
| `8.2-04` | Track work-order status. | §8.2 | `P1` | `UNKNOWN` | M7. |
| `8.2-05` | Attach photos and documents. | §8.2 | `P1` | `UNKNOWN` | M7; uses M2 attachments. |
| `8.2-06` | Record diagnosis and resolution. | §8.2 | `P1` | `UNKNOWN` | M7. |
| `8.2-07` | Record labour and parts used. | §8.2 | `P1` | `UNKNOWN` | M7; a parts issue is a stock movement carrying the work-order id (guide 5.5). |
| `8.2-08` | Record internal and external service costs. | §8.2 | `P1` | `UNKNOWN` | M7. |
| `8.2-09` | Track contractor work. | §8.2 | `P1` | `UNKNOWN` | M7 as external costs on the work order. Inferred. |
| `8.2-10` | Maintain a complete intervention history. | §8.2 | `P1` | `UNKNOWN` | M7. |

### 8.3 Preventive maintenance

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `8.3-01` | Recurring maintenance schedules. | §8.3 | `P1` | `UNKNOWN` | M7; the generator creates no duplicates on rerun. |
| `8.3-02` | Service intervals by asset or system. | §8.3 | `P1` | `UNKNOWN` | M7. |
| `8.3-03` | Automated reminders. | §8.3 | `P1` | `UNKNOWN` | M7. |
| `8.3-04` | Inspection checklists. | §8.3 | `P1` | `UNKNOWN` | M7. |
| `8.3-05` | Maintenance calendars. | §8.3 | `P1` | `UNKNOWN` | M7. |
| `8.3-06` | Overdue-task alerts. | §8.3 | `P1` | `UNKNOWN` | M7. |
| `8.3-07` | Compliance and service evidence. | §8.3 | `P1` | `UNKNOWN` | M7 as service evidence (history, checklists, attachments). The product never states compliance (guide 4.5). |

### 8.4 Facility categories

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `8.4-01` | HVAC and air conditioning. | §8.4 | `P1` | `UNKNOWN` | M7; an asset category held as data, not code. Inferred: the guide names no category list. |
| `8.4-02` | Elevators. | §8.4 | `P1` | `UNKNOWN` | M7; an asset category held as data, not code. Inferred: the guide names no category list. |
| `8.4-03` | Swimming pools. | §8.4 | `P1` | `UNKNOWN` | M7; an asset category held as data, not code. Inferred: the guide names no category list. |
| `8.4-04` | Heating systems. | §8.4 | `P1` | `UNKNOWN` | M7; an asset category held as data, not code. Inferred: the guide names no category list. |
| `8.4-05` | Water systems. | §8.4 | `P1` | `UNKNOWN` | M7; an asset category held as data, not code. Inferred: the guide names no category list. |
| `8.4-06` | Electrical installations. | §8.4 | `P1` | `UNKNOWN` | M7; an asset category held as data, not code. Inferred: the guide names no category list. |
| `8.4-07` | Fire-safety systems. | §8.4 | `P1` | `UNKNOWN` | M7; an asset category held as data, not code. Inferred: the guide names no category list. |
| `8.4-08` | Kitchen equipment. | §8.4 | `P1` | `UNKNOWN` | M7; an asset category held as data, not code. Inferred: the guide names no category list. |
| `8.4-09` | Laundry equipment. | §8.4 | `P1` | `UNKNOWN` | M7; an asset category held as data, not code. Inferred: the guide names no category list. |
| `8.4-10` | Guest-room equipment. | §8.4 | `P1` | `UNKNOWN` | M7; an asset category held as data, not code. Inferred: the guide names no category list. |
| `8.4-11` | Outdoor areas and parking facilities. | §8.4 | `P1` | `UNKNOWN` | M7 as an asset category only. Parking management is a seam (guide §2). Inferred. |

### 8.5 QR asset management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `8.5-01` | Generate a QR code for each asset. | §8.5 | `P1` | `UNKNOWN` | M7; the QR carries an opaque token and scanning requires sign-in (guide 5.5). |
| `8.5-02` | Scan an asset using a mobile device. | §8.5 | `P1` | `UNKNOWN` | M7. |
| `8.5-03` | View asset details and service history. | §8.5 | `P1` | `UNKNOWN` | M7. |
| `8.5-04` | Submit a fault report. | §8.5 | `P1` | `UNKNOWN` | M7. |
| `8.5-05` | Create a work order. | §8.5 | `P1` | `UNKNOWN` | M7. |
| `8.5-06` | View warranty and next service date. | §8.5 | `P1` | `UNKNOWN` | M7. |

## §9 Food and Beverage Management

### 9.1 Restaurant operations

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `9.1-01` | Restaurant POS. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-02` | Table and floor management. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-03` | Table reservations. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-04` | Orders and order items. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-05` | Menu and price-list management. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-06` | Discounts and promotions. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-07` | Waiter and cashier assignment. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-08` | Kitchen display system integration. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-09` | Split bills and combined bills. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-10` | Room-charge transactions. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-11` | Room service orders. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |
| `9.1-12` | Service and sales reporting. | §9.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation; Phase 2 per guide §11. |

### 9.2 Kitchen management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `9.2-01` | Recipe and ingredient management. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-02` | Standard recipes and portion sizes. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-03` | Recipe costing. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-04` | Food cost percentage. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-05` | Ingredient stock deduction. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-06` | Food production and preparation records. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-07` | Buffet planning. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-08` | Waste and spoilage recording. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-09` | Temperature-control records. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-10` | Allergen information. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-11` | Nutritional information, where required. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |
| `9.2-12` | Recipe version history. | §9.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Recipes and F&B costing; Phase 2 per guide §11. Recipes will plug into the expected-consumption engine. |

### 9.3 Bar management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `9.3-01` | Beverage catalogue. | §9.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). F&B costing; Phase 2 per guide §11. |
| `9.3-02` | Cocktail recipes. | §9.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). F&B costing; Phase 2 per guide §11. |
| `9.3-03` | Standard pouring measures. | §9.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). F&B costing; Phase 2 per guide §11. |
| `9.3-04` | Bottle and keg tracking. | §9.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). F&B costing; Phase 2 per guide §11. |
| `9.3-05` | Bar stock counts. | §9.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). F&B costing. Generic M4 stock counts already work for a bar store location. |
| `9.3-06` | Sales and consumption comparison. | §9.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). F&B costing; Phase 2 per guide §11. |
| `9.3-07` | Beverage cost percentage. | §9.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). F&B costing; Phase 2 per guide §11. |
| `9.3-08` | Waste, breakage, and write-off records. | §9.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). F&B costing. Generic M4 write-offs already work for a bar store location. |

## §10 Linen and Laundry Management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `10-01` | Register linen, towels, bedding, tablecloths, and uniforms. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-02` | Track clean and dirty quantities. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-03` | Record collection from departments. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-04` | Record dispatch to internal or external laundry. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-05` | Record returned quantities. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-06` | Record damaged, missing, and written-off items. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-07` | Track laundry supplier and service costs. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-08` | Calculate laundry cost per occupied room. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-09` | Monitor stock levels by department. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-10` | Set minimum stock quantities. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-11` | Track washing cycles where relevant. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |
| `10-12` | Report linen losses and replacement requirements. | §10 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Linen; Phase 2 per guide §11. Linen will reuse stock locations and movements. |

## §11 Workforce and HR Management

### 11.1 Employee records

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `11.1-01` | Employee profiles. | §11.1 | `P2` | `UNKNOWN` | Workforce; Phase 2 per guide §11. Phase 1 users and memberships are identity only, not employee records. Inferred: the guide's seam list names workforce scheduling, not records. |
| `11.1-02` | Job positions and departments. | §11.1 | `P2` | `UNKNOWN` | Workforce; Phase 2 per guide §11. Phase 1 users and memberships are identity only, not employee records. Inferred: the guide's seam list names workforce scheduling, not records. |
| `11.1-03` | Employment and contract records. | §11.1 | `P2` | `UNKNOWN` | Workforce; Phase 2 per guide §11. Phase 1 users and memberships are identity only, not employee records. Inferred: the guide's seam list names workforce scheduling, not records. |
| `11.1-04` | Relevant documents and certificates. | §11.1 | `P2` | `UNKNOWN` | Workforce; Phase 2 per guide §11. Phase 1 users and memberships are identity only, not employee records. Inferred: the guide's seam list names workforce scheduling, not records. |
| `11.1-05` | Training records. | §11.1 | `P2` | `UNKNOWN` | Workforce; Phase 2 per guide §11. Phase 1 users and memberships are identity only, not employee records. Inferred: the guide's seam list names workforce scheduling, not records. |
| `11.1-06` | Uniform and equipment assignments. | §11.1 | `P2` | `UNKNOWN` | Workforce; Phase 2 per guide §11. Phase 1 users and memberships are identity only, not employee records. Inferred: the guide's seam list names workforce scheduling, not records. |
| `11.1-07` | Document expiry reminders. | §11.1 | `P2` | `UNKNOWN` | Workforce; Phase 2 per guide §11. Phase 1 users and memberships are identity only, not employee records. Inferred: the guide's seam list names workforce scheduling, not records. |
| `11.1-08` | Employment status and history. | §11.1 | `P2` | `UNKNOWN` | Workforce; Phase 2 per guide §11. Phase 1 users and memberships are identity only, not employee records. Inferred: the guide's seam list names workforce scheduling, not records. |

### 11.2 Scheduling and attendance

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `11.2-01` | Shift planning. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-02` | Shift templates. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-03` | Employee availability. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-04` | Shift swaps and replacements. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-05` | Attendance records. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-06` | Working-time records. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-07` | Overtime. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-08` | Night work. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-09` | Sunday and public-holiday work. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-10` | Annual leave. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-11` | Sick leave and other absences. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-12` | Department-level schedules. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |
| `11.2-13` | Integration with time-clock systems. | §11.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. Payroll calculation stays out of scope (guide §2). |

### 11.3 Workforce analytics

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `11.3-01` | Labour cost by department. | §11.3 | `P1` | `UNKNOWN` | M8; entered or imported monthly totals only, marked as imported (guide 5.6). |
| `11.3-02` | Labour cost per occupied room. | §11.3 | `P2` | `UNKNOWN` | Derivable from imported totals but not an M8 tile. Inferred. |
| `11.3-03` | Planned versus actual staffing. | §11.3 | `P2` | `UNKNOWN` | Workforce analytics; Phase 2 per guide §11. Inferred. |
| `11.3-04` | Workload by shift. | §11.3 | `P2` | `UNKNOWN` | Workforce analytics; Phase 2 per guide §11. Inferred. |
| `11.3-05` | Housekeeping productivity. | §11.3 | `P2` | `UNKNOWN` | M6 captures the task data; the report is workforce analytics. Inferred. |
| `11.3-06` | Maintenance task completion. | §11.3 | `P2` | `UNKNOWN` | M7 captures the data and M8 shows open and overdue work orders; the workforce report is later. Inferred. |
| `11.3-07` | Overtime analysis. | §11.3 | `P2` | `UNKNOWN` | Workforce analytics; Phase 2 per guide §11. Inferred. |
| `11.3-08` | Staffing forecasts based on occupancy. | §11.3 | `P3` | `UNKNOWN` | Forecasting is on the seam list (guide §2); Phase 3 per PRD §27. |

## §12 Finance and Accounting

### 12.1 Revenue management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `12.1-01` | Revenue by department. | §12.1 | `P1` | `UNKNOWN` | M8 tile; PMS revenue by department, read in M3. |
| `12.1-02` | Revenue by room and room type. | §12.1 | `P2` | `UNKNOWN` | Revenue intelligence; Phase 2 per guide §11. Inferred: not among the M8 tiles. |
| `12.1-03` | Revenue by sales channel. | §12.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; Phase 2 per guide §11. |
| `12.1-04` | Revenue by guest segment. | §12.1 | `P2` | `UNKNOWN` | Revenue intelligence; Phase 2 per guide §11. Inferred: not among the M8 tiles. |
| `12.1-05` | Revenue by date and season. | §12.1 | `P1` | `UNKNOWN` | M8 by business date (today, month to date, year to date) from PMS daily statistics. Season grouping is not specified. Inferred. |
| `12.1-06` | Ancillary revenue. | §12.1 | `P1` | `UNKNOWN` | M8, only as far as it appears in the PMS revenue-by-department figures (M3). Inferred. |
| `12.1-07` | Food and beverage revenue. | §12.1 | `P1` | `UNKNOWN` | M8, only as far as it appears in the PMS revenue-by-department figures (M3). Inferred; depends on Q13. |
| `12.1-08` | Spa, event, and other service revenue. | §12.1 | `P1` | `UNKNOWN` | M8, only as far as it appears in the PMS revenue-by-department figures (M3). Inferred. |

### 12.2 Expense management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `12.2-01` | Labour costs. | §12.2 | `P1` | `UNKNOWN` | M8; entered or imported monthly totals per department, marked as imported (guide 5.6). |
| `12.2-02` | Procurement costs. | §12.2 | `P1` | `UNKNOWN` | M5 and M8; purchasing spend is reported separately and labelled as spend (guide 5.6). |
| `12.2-03` | Energy and utility costs. | §12.2 | `P1` | `UNKNOWN` | M8; entered or imported monthly totals per department, marked as imported (guide 5.6). |
| `12.2-04` | Maintenance costs. | §12.2 | `P1` | `UNKNOWN` | M7 work-order costs, into the M8 cost ledger. |
| `12.2-05` | Food and beverage costs. | §12.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). F&B costing; Phase 2 per guide §11. Stock issued to F&B departments still shows in the Phase 1 cost ledger as a department expense. |
| `12.2-06` | Marketing costs. | §12.2 | `P1` | `UNKNOWN` | M8, only where bought through M5 as non-stock purchases (cost on receipt). No other source in Phase 1. Inferred. |
| `12.2-07` | External service costs. | §12.2 | `P1` | `UNKNOWN` | M7 external costs on work orders and M5 non-stock purchases, into the M8 cost ledger. |
| `12.2-08` | Department-level expenses. | §12.2 | `P1` | `UNKNOWN` | M8 cost ledger. |
| `12.2-09` | Property-level expenses. | §12.2 | `P1` | `UNKNOWN` | M8 cost ledger. |

### 12.3 Financial workflows

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `12.3-01` | Supplier invoice records. | §12.3 | `P1` | `UNKNOWN` | M5; a record for matching. Posts nothing to any general ledger (guide 5.3). |
| `12.3-02` | Customer invoice records. | §12.3 | `Out` | `UNKNOWN` | Belongs to the hotel's accounting system; statutory accounting is out of scope (guide §2, PRD §12). Inferred. |
| `12.3-03` | Payment status. | §12.3 | `P1` | `UNKNOWN` | M5, for supplier invoices only, as a recorded status behind the M8 'outstanding supplier invoices' tile. No payments are processed. Inferred. |
| `12.3-04` | Accounts payable data. | §12.3 | `Out` | `UNKNOWN` | Belongs to the hotel's accounting system; statutory accounting is out of scope (guide §2, PRD §12). Inferred. |
| `12.3-05` | Accounts receivable data. | §12.3 | `Out` | `UNKNOWN` | Belongs to the hotel's accounting system; statutory accounting is out of scope (guide §2, PRD §12). Inferred. |
| `12.3-06` | Cash-flow reporting. | §12.3 | `Out` | `UNKNOWN` | Belongs to the hotel's accounting system; statutory accounting is out of scope (guide §2, PRD §12). Inferred. |
| `12.3-07` | Budgets and forecasts. | §12.3 | `P1` | `UNKNOWN` | M8 budgets per property, department, category and month. Forecasts are Phase 3 (seam, guide §2). |
| `12.3-08` | Actual-versus-budget analysis. | §12.3 | `P1` | `UNKNOWN` | M8. |
| `12.3-09` | Profit and loss reporting. | §12.3 | `Out` | `UNKNOWN` | Statutory P&L stays in the accounting system (guide §2, PRD §12). Management profit tiles are conditional in M8 (guide 5.6). Inferred. |
| `12.3-10` | Balance-sheet data through accounting integration. | §12.3 | `Out` | `UNKNOWN` | Belongs to the hotel's accounting system; statutory accounting is out of scope (guide §2, PRD §12). Inferred. |
| `12.3-11` | Cost centres. | §12.3 | `P1` | `UNKNOWN` | M8. |
| `12.3-12` | Chart-of-accounts mapping. | §12.3 | `P2` | `UNKNOWN` | Accounting integration; not in the guide. Depends on Q12. Inferred. |
| `12.3-13` | Bank transaction imports or integrations. | §12.3 | `P2` | `UNKNOWN` | Not in the guide. Inferred. |
| `12.3-14` | Accounting-system integration. | §12.3 | `P2` | `UNKNOWN` | Not in the guide; Phase 1 takes imported totals only (guide 6.4). Depends on Q12. Inferred. |
| `12.3-15` | USALI-aligned reporting, where required. | §12.3 | `P2` | `UNKNOWN` | Not in the guide. Ask under Q14; the cost-ledger categories should not block it. Inferred. |

### 12.4 Cost allocation

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `12.4-01` | Allocate shared costs across departments. | §12.4 | `P2` | `UNKNOWN` | Allocation rules are not in M8; the Phase 1 cost ledger records direct costs only. Inferred. |
| `12.4-02` | Allocate costs by property. | §12.4 | `P1` | `UNKNOWN` | M8; every cost entry carries its property. Direct attribution only; allocation rules for shared costs are later. Inferred. |
| `12.4-03` | Allocate costs by legal entity. | §12.4 | `P1` | `UNKNOWN` | M8; every cost entry carries its legal entity. Direct attribution only. Inferred. |
| `12.4-04` | Calculate cost per occupied room. | §12.4 | `P1` | `UNKNOWN` | M6 and M8, for consumables only. Total operating cost per occupied room needs complete cost data (guide 5.6). |
| `12.4-05` | Calculate cost per guest. | §12.4 | `P1` | `UNKNOWN` | M6, for consumables only. |
| `12.4-06` | Track direct and indirect costs. | §12.4 | `P2` | `UNKNOWN` | Allocation rules are not in M8; the Phase 1 cost ledger records direct costs only. Inferred. |
| `12.4-07` | Maintain allocation rules and history. | §12.4 | `P2` | `UNKNOWN` | Allocation rules are not in M8; the Phase 1 cost ledger records direct costs only. Inferred. |

## §13 Revenue and Yield Management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `13-01` | Rate plans. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management. Rates are PMS-owned; AIDEA does not change prices (guide §2). |
| `13-02` | Seasonal pricing. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; revenue intelligence is Phase 2 per guide §11. |
| `13-03` | Dynamic pricing rules. | §13 | `Out` | `UNKNOWN` | Automated price changes are out of scope until a human approves in writing (guide §2). |
| `13-04` | Occupancy analysis. | §13 | `P1` | `UNKNOWN` | M8 occupancy tile from PMS daily statistics. Deeper analysis is revenue intelligence (Phase 2). Inferred. |
| `13-05` | Demand forecasting. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Forecasting; Phase 3 per PRD §27. |
| `13-06` | Competitor-rate data integration, where licensed and available. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; revenue intelligence is Phase 2 per guide §11. |
| `13-07` | Sales-channel performance. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; revenue intelligence is Phase 2 per guide §11. |
| `13-08` | ADR. | §13 | `P1` | `UNKNOWN` | M8 tile; the PMS's own daily figure, read in M3 (guide 5.6). |
| `13-09` | RevPAR. | §13 | `P1` | `UNKNOWN` | M8 tile; the PMS's own daily figure, read in M3 (guide 5.6). |
| `13-10` | GOPPAR. | §13 | `P1` | `UNKNOWN` | Conditional: shown only when a human has declared the period's cost data complete (guide 5.6). Not in the M8 tile list. |
| `13-11` | Pickup analysis. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; revenue intelligence is Phase 2 per guide §11. |
| `13-12` | Booking pace analysis. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; revenue intelligence is Phase 2 per guide §11. |
| `13-13` | Length-of-stay analysis. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; revenue intelligence is Phase 2 per guide §11. |
| `13-14` | Cancellation and no-show analysis. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; revenue intelligence is Phase 2 per guide §11. |
| `13-15` | Minimum-stay rules. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; revenue intelligence is Phase 2 per guide §11. |
| `13-16` | Room-type yield analysis. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Revenue management; revenue intelligence is Phase 2 per guide §11. |
| `13-17` | Revenue forecasts. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Forecasting; Phase 3 per PRD §27. |
| `13-18` | Actual-versus-forecast reporting. | §13 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Forecasting; Phase 3 per PRD §27. |

## §14 Guest Relationship Management (CRM)

### 14.1 Guest profiles

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `14.1-01` | Guest profile and contact details. | §14.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Phase 1 stores no guest names or contact details (guide 4.5). |
| `14.1-02` | Reservation history. | §14.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Phase 1 stores no guest names or contact details (guide 4.5). |
| `14.1-03` | Stay and spend history. | §14.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Phase 1 stores no guest names or contact details (guide 4.5). |
| `14.1-04` | Preferences and service notes. | §14.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Phase 1 stores no guest names or contact details (guide 4.5). |
| `14.1-05` | VIP and loyalty status. | §14.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Phase 1 reads only a VIP or service-level flag per reservation for consumption standards (guide 4.5). |
| `14.1-06` | Guest segmentation. | §14.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Phase 1 stores no guest names or contact details (guide 4.5). |
| `14.1-07` | Corporate and travel-agent relationships. | §14.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Phase 1 stores no guest names or contact details (guide 4.5). |
| `14.1-08` | Communication history. | §14.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Phase 1 stores no guest names or contact details (guide 4.5). |
| `14.1-09` | Repeat-guest identification. | §14.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Phase 1 stores no guest names or contact details (guide 4.5). |

### 14.2 Guest communication

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `14.2-01` | Email integration. | §14.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Automated guest messaging is out of scope until approved in writing (guide §2). |
| `14.2-02` | SMS integration. | §14.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Automated guest messaging is out of scope until approved in writing (guide §2). |
| `14.2-03` | Messaging-provider integrations. | §14.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Automated guest messaging is out of scope until approved in writing (guide §2). |
| `14.2-04` | Pre-arrival communications. | §14.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Automated guest messaging is out of scope until approved in writing (guide §2). |
| `14.2-05` | In-stay communications. | §14.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Automated guest messaging is out of scope until approved in writing (guide §2). |
| `14.2-06` | Post-stay communications. | §14.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Automated guest messaging is out of scope until approved in writing (guide §2). |
| `14.2-07` | Automated confirmations and reminders. | §14.2 | `Out` | `UNKNOWN` | Automated guest messaging is out of scope until a human approves in writing (guide §2). |
| `14.2-08` | Guest surveys. | §14.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Automated guest messaging is out of scope until approved in writing (guide §2). |
| `14.2-09` | Birthday or occasion messages where permitted. | §14.2 | `Out` | `UNKNOWN` | Automated guest messaging is out of scope until a human approves in writing (guide §2). Needs personal data Phase 1 does not store (guide 4.5). |
| `14.2-10` | Offers for returning guests. | §14.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM; Phase 2 per guide §11. Automated guest messaging is out of scope until approved in writing (guide §2). |

### 14.3 Guest experience

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `14.3-01` | Digital check-in workflows. | §14.3 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Check-in is a front-desk function. |
| `14.3-02` | Digital concierge. | §14.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `14.3-03` | Guest service requests. | §14.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `14.3-04` | Room-service requests. | §14.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `14.3-05` | Additional-service bookings. | §14.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `14.3-06` | Spa and wellness bookings. | §14.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `14.3-07` | Transfer requests. | §14.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `14.3-08` | Complaint management. | §14.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `14.3-09` | Guest satisfaction tracking. | §14.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |

## §15 Reputation Management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `15-01` | Review aggregation from supported platforms. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation; no phase named in guide §11. |
| `15-02` | Google review integration, where available. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation; no phase named in guide §11. |
| `15-03` | Booking.com review integration, where available. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation; no phase named in guide §11. |
| `15-04` | Tripadvisor integration, where available. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation; no phase named in guide §11. |
| `15-05` | Guest-rating trends. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation; no phase named in guide §11. |
| `15-06` | Sentiment analysis. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation; no phase named in guide §11. |
| `15-07` | Review categorization. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation; no phase named in guide §11. |
| `15-08` | Detection of recurring complaints. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation; no phase named in guide §11. |
| `15-09` | Competitor benchmarking using permitted data sources. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation; no phase named in guide §11. |
| `15-10` | Response drafting and workflow. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation. Automated review replies are out of scope until a human approves in writing (guide §2). |
| `15-11` | Department-level feedback reports. | §15 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Reputation; no phase named in guide §11. |

## §16 Energy and Utilities Management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `16-01` | Electricity consumption. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-02` | Water consumption. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-03` | Gas consumption. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-04` | Heating and cooling consumption. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-05` | Cost by property. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. Phase 1 holds only imported monthly utility cost totals (guide 5.6, M8). |
| `16-06` | Cost by floor or zone where metering allows. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-07` | Cost per occupied room. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-08` | Cost per guest. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-09` | Historical comparisons. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-10` | Consumption anomaly alerts. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-11` | Water-leak detection through compatible sensors. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-12` | Temperature monitoring. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-13` | Smart-meter integration. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-14` | Building Management System (BMS) integration. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-15` | HVAC automation through approved integrations. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `16-16` | Energy performance reports. | §16 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |

## §17 Spa, Wellness, and Additional Services

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `17-01` | Treatment catalogue. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-02` | Appointment booking. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-03` | Therapist schedules. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-04` | Room and facility availability. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-05` | Service price lists. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-06` | Packages and promotions. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-07` | Product consumption standards. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-08` | Service inventory. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-09` | Guest booking management. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-10` | Charge-to-room support. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-11` | Revenue and utilization reporting. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |
| `17-12` | Pool and sauna operational checklists. | §17 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Spa; no phase named in guide §11. |

## §18 Events and Conference Management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `18-01` | Event-space register. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-02` | Event calendar. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-03` | Space reservations. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-04` | Room layouts and capacity. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-05` | Event requirements. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-06` | Equipment and technical requirements. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-07` | Catering requirements. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-08` | Event proposals and quotations. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-09` | Contracts and deposits. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-10` | Event orders and service checklists. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-11` | Invoicing and payment tracking. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |
| `18-12` | Event cost and profitability reporting. | §18 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Events; no phase named in guide §11. |

## §19 Parking Management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `19-01` | Parking-space register. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-02` | Space availability. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-03` | Parking reservations. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-04` | Vehicle registration. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-05` | Guest and reservation association. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-06` | Entry and exit records. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-07` | Parking charges. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-08` | Complimentary parking rules. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-09` | EV charging-point register. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-10` | Charging-session data through supported integrations. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-11` | Parking utilization reports. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |
| `19-12` | Barrier and access-control integrations. | §19 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Parking; no phase named in guide §11. |

## §20 Document and Contract Management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `20-01` | Supplier contracts. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. M5 already attaches supplier documents with expiry reminders. |
| `20-02` | Employee contracts. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-03` | Agency contracts. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-04` | Lease agreements. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-05` | Licences and permits. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-06` | Certificates. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. M7 already tracks asset certificate and inspection expiry. |
| `20-07` | Insurance documents. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-08` | Maintenance records. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-09` | Inspection reports. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-10` | Document expiry reminders. | §20 | `P1` | `UNKNOWN` | Limited: supplier documents (M5) and asset certificates and inspections (M7), raised through M8 alerts. The general document module is a seam. |
| `20-11` | Version history. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-12` | Approval workflows. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-13` | Signature status. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-14` | Access permissions. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |
| `20-15` | Audit history. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Row-level audit exists for every table from M1. |
| `20-16` | Search and metadata. | §20 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Document and contract module; Phase 2 per guide §11. Phase 1 has attachments on records (M2) but no document module. |

## §21 Compliance, Safety, and Quality Management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `21-01` | Fire-safety inspection records. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module. Fire-safety systems can be assets with preventive schedules and service evidence in M7; that is not a compliance record. |
| `21-02` | Occupational health and safety records. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-03` | Sanitary inspection records. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-04` | HACCP documentation and checklists. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-05` | Food-temperature records. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-06` | Hygiene inspections. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-07` | Regulatory inspection records. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-08` | Licence and certificate expiry dates. | §21 | `P1` | `UNKNOWN` | Limited: asset certificate and inspection expiry (M7) and supplier documents (M5). The compliance register is a seam. Inferred. |
| `21-09` | Incident and accident records. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-10` | Security incident records. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-11` | Operational checklists. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module. Housekeeping and maintenance checklists exist in M6 and M7. |
| `21-12` | Internal audits. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-13` | Corrective and preventive actions. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-14` | Risk register. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module; no phase named in guide §11. The product never states that the hotel is compliant (guide 4.5). |
| `21-15` | Compliance evidence and audit trail. | §21 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Compliance module. Row-level audit exists from M1. The product never states that the hotel is compliant (guide 4.5). |

## §22 AI Intelligence and Automation

### 22.1 AI Hotel Assistant

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `22.1-01` | How much did we spend on maintenance this month? | §22.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. Example question, not a feature; the M8 metric registry is the seam it will read from. |
| `22.1-02` | Which department exceeded its budget? | §22.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. Example question, not a feature; the M8 metric registry is the seam it will read from. |
| `22.1-03` | Which supplier increased prices the most? | §22.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. Example question, not a feature; the M8 metric registry is the seam it will read from. |
| `22.1-04` | What is the operating cost per occupied room? | §22.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. Example question, not a feature; the M8 metric registry is the seam it will read from. |
| `22.1-05` | What is the restaurant's profitability? | §22.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. Example question, not a feature; the M8 metric registry is the seam it will read from. |
| `22.1-06` | Which rooms have the highest number of maintenance incidents? | §22.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. Example question, not a feature; the M8 metric registry is the seam it will read from. |
| `22.1-07` | How many units of shampoo were consumed last month? | §22.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. Example question, not a feature; the M8 metric registry is the seam it will read from. |
| `22.1-08` | Compare this October with the same period last year. | §22.1 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. Example question, not a feature; the M8 metric registry is the seam it will read from. |

### 22.2 Forecasting and anomaly detection

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `22.2-01` | Occupancy forecasting. | §22.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI forecasting and anomaly detection; Phase 3 per PRD §27. |
| `22.2-02` | Consumable-demand forecasting. | §22.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI forecasting and anomaly detection; Phase 3 per PRD §27. |
| `22.2-03` | Procurement forecasting. | §22.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI forecasting and anomaly detection; Phase 3 per PRD §27. |
| `22.2-04` | Expense forecasting. | §22.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI forecasting and anomaly detection; Phase 3 per PRD §27. |
| `22.2-05` | Workforce-demand forecasting. | §22.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI forecasting and anomaly detection; Phase 3 per PRD §27. |
| `22.2-06` | Revenue forecasting. | §22.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI forecasting and anomaly detection; Phase 3 per PRD §27. |
| `22.2-07` | Unusual consumption detection. | §22.2 | `P1` | `UNKNOWN` | M6; deterministic variance thresholds, not AI. Statistical or AI detection is Phase 3. |
| `22.2-08` | Unusual cost detection. | §22.2 | `P1` | `UNKNOWN` | M8 alert on cost variance; deterministic rule, not AI. Inferred. |
| `22.2-09` | Supplier-price anomaly detection. | §22.2 | `P1` | `UNKNOWN` | M5; deterministic rule, a percentage against a trailing average (guide 5.3), not AI. |
| `22.2-10` | Energy-consumption anomaly detection. | §22.2 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI forecasting and anomaly detection; Phase 3 per PRD §27. |

### 22.3 Workflow automation

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `22.3-01` | Draft purchase orders from stock thresholds. | §22.3 | `P1` | `UNKNOWN` | M5; replenishment suggestions become draft purchase requests, which still need approval (guide 5.3). |
| `22.3-02` | Assign housekeeping tasks from room events. | §22.3 | `P1` | `UNKNOWN` | M6; task generation from PMS events and assignment by floor, zone or workload. Switchable per property. |
| `22.3-03` | Create maintenance tasks from guest or staff reports. | §22.3 | `P1` | `UNKNOWN` | M7, from staff reports only. Guest-originated reports need the CRM seam. |
| `22.3-04` | Generate management reports. | §22.3 | `P1` | `UNKNOWN` | M8 scheduled reports. |
| `22.3-05` | Send scheduled reports to authorized recipients. | §22.3 | `P1` | `UNKNOWN` | M8; by email as PDF and XLSX. |
| `22.3-06` | Notify managers of budget variances. | §22.3 | `P1` | `UNKNOWN` | M8 alert. |
| `22.3-07` | Summarize guest feedback. | §22.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI and reputation; Phase 3 per PRD §27. |
| `22.3-08` | Recommend corrective actions. | §22.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI; Phase 3 per PRD §27. |

### 22.4 Employee assistant

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `22.4-01` | Explain assigned tasks. | §22.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. |
| `22.4-02` | Provide room-specific cleaning checklists. | §22.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3. Checklists by room type exist without AI in M6. |
| `22.4-03` | Retrieve approved procedures. | §22.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. |
| `22.4-04` | Explain maintenance procedures from approved documentation. | §22.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. |
| `22.4-05` | Answer role-specific operational questions. | §22.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. |
| `22.4-06` | Translate approved operational instructions where useful. | §22.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). AI assistant; Phase 3 per guide §11. |

## §23 Integrations and External Systems

### 23.1 PMS and hotel systems

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `23.1-01` | Oracle OPERA Cloud. | §23.1 | `P1` | `UNKNOWN` | M3 adapter skeleton only, until credentials and official documentation arrive; the real path is proven in M9 if discovery produces access (guide 6.2, 6.3). |
| `23.1-02` | Oracle OPERA 5, subject to available integration options. | §23.1 | `P1` | `UNKNOWN` | No dedicated adapter planned. Covered by the M3 file-import adapter until discovery confirms version and interfaces (Q3, Q17). Inferred. |
| `23.1-03` | Leasy. | §23.1 | `P1` | `UNKNOWN` | Nothing is built until discovery says what Leasy is and how it exports data (guide 6.2, question A1). |
| `23.1-04` | Other PMS platforms. | §23.1 | `P1` | `UNKNOWN` | M3; the adapter interface plus CSV/XLSX file import is the fallback for any PMS. No other vendor adapters. |
| `23.1-05` | Channel managers. | §23.1 | `Out` | `UNKNOWN` | Distribution belongs to reservations, which the PMS owns (guide §2, 6.4). Inferred. |
| `23.1-06` | Booking and distribution systems. | §23.1 | `Out` | `UNKNOWN` | Distribution belongs to reservations, which the PMS owns (guide §2, 6.4). Inferred. |

### 23.2 Distribution channels

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `23.2-01` | Booking.com. | §23.2 | `Out` | `UNKNOWN` | Distribution belongs to reservations, which the PMS owns (guide §2, 6.4). Inferred: the guide does not list distribution channels. |
| `23.2-02` | Expedia. | §23.2 | `Out` | `UNKNOWN` | Distribution belongs to reservations, which the PMS owns (guide §2, 6.4). Inferred: the guide does not list distribution channels. |
| `23.2-03` | Airbnb, where relevant. | §23.2 | `Out` | `UNKNOWN` | Distribution belongs to reservations, which the PMS owns (guide §2, 6.4). Inferred: the guide does not list distribution channels. |
| `23.2-04` | Global Distribution Systems (GDS). | §23.2 | `Out` | `UNKNOWN` | Distribution belongs to reservations, which the PMS owns (guide §2, 6.4). Inferred: the guide does not list distribution channels. |
| `23.2-05` | Metasearch platforms. | §23.2 | `Out` | `UNKNOWN` | Distribution belongs to reservations, which the PMS owns (guide §2, 6.4). Inferred: the guide does not list distribution channels. |
| `23.2-06` | Channel-manager providers. | §23.2 | `Out` | `UNKNOWN` | Distribution belongs to reservations, which the PMS owns (guide §2, 6.4). Inferred: the guide does not list distribution channels. |

### 23.3 Payments and fiscalization

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `23.3-01` | Bank POS terminals. | §23.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation. Inferred for payment items. |
| `23.3-02` | Payment gateways. | §23.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation. Inferred for payment items. |
| `23.3-03` | Online payments. | §23.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation. Inferred for payment items. |
| `23.3-04` | Payment links. | §23.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation. Inferred for payment items. |
| `23.3-05` | Refund workflows. | §23.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). POS and fiscalisation. Inferred for payment items. |
| `23.3-06` | Croatian fiscalization services. | §23.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Fiscalisation; validate the Croatian rules in force before scoping (guide §11). |
| `23.3-07` | E-invoicing providers. | §23.3 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Grouped with fiscalisation. Inferred. |
| `23.3-08` | Accounting integrations. | §23.3 | `P2` | `UNKNOWN` | Not in the guide; Phase 1 takes imported totals only (guide 6.4). Depends on Q12. Inferred. |

### 23.4 Business and productivity tools

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `23.4-01` | Accounting software. | §23.4 | `P2` | `UNKNOWN` | Not mentioned in the guide. Inferred. |
| `23.4-02` | Banks and bank-data providers. | §23.4 | `P2` | `UNKNOWN` | Not mentioned in the guide. Inferred. |
| `23.4-03` | Google Workspace. | §23.4 | `P2` | `UNKNOWN` | Not mentioned in the guide. Inferred. |
| `23.4-04` | Microsoft 365. | §23.4 | `P2` | `UNKNOWN` | Not mentioned in the guide. Inferred. |
| `23.4-05` | Email providers. | §23.4 | `P1` | `UNKNOWN` | M2 notification email and M5 purchase-order dispatch; outbound transactional email to staff and suppliers only. Provider choice is a dependency decision. |
| `23.4-06` | SMS and messaging providers. | §23.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM and guest messaging. Inferred. |
| `23.4-07` | Smart locks. | §23.4 | `Out` | `UNKNOWN` | Key handling is a front-desk function of the PMS (guide §2). Inferred. |
| `23.4-08` | BMS systems. | §23.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `23.4-09` | Smart meters. | §23.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Energy; Phase 2 per guide §11. |
| `23.4-10` | Time-clock systems. | §23.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Workforce scheduling; Phase 2 per guide §11. |

### 23.5 Integration management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `23.5-01` | REST API. | §23.5 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Public REST API; Phase 2 per guide §11. D3 keeps it possible without rewrites. |
| `23.5-02` | Webhooks. | §23.5 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Outbound webhooks; Phase 2 per guide §11. The M2 outbox is the seam. |
| `23.5-03` | API keys. | §23.5 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). Belongs to the public API; Phase 2 per guide §11. |
| `23.5-04` | OAuth connections. | §23.5 | `P1` | `UNKNOWN` | M3 connections with encrypted credentials. A specific OAuth flow is built only when an adapter's supplied documentation requires it (guide 6.3). Inferred. |
| `23.5-05` | Integration status dashboard. | §23.5 | `P1` | `UNKNOWN` | M3 integration framework (guide 6.1). |
| `23.5-06` | Synchronization logs. | §23.5 | `P1` | `UNKNOWN` | M3 integration framework (guide 6.1). |
| `23.5-07` | Error monitoring. | §23.5 | `P1` | `UNKNOWN` | M3 dead-letter queue and sync log; application error tracking in M9. |
| `23.5-08` | Retry mechanisms. | §23.5 | `P1` | `UNKNOWN` | M3 integration framework (guide 6.1). |
| `23.5-09` | Duplicate-event protection. | §23.5 | `P1` | `UNKNOWN` | M3 integration framework (guide 6.1). |
| `23.5-10` | Data mapping and reconciliation. | §23.5 | `P1` | `UNKNOWN` | M3 integration framework (guide 6.1). |
| `23.5-11` | Integration health alerts. | §23.5 | `P1` | `UNKNOWN` | M3 integration framework (guide 6.1). |

## §24 Mobile Applications

### 24.1 Housekeeping app

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `24.1-01` | Assigned room list. | §24.1 | `P1` | `UNKNOWN` | M6; PWA under /m, phone-first with an offline queue (D9). Not a native app. |
| `24.1-02` | Cleaning checklists. | §24.1 | `P1` | `UNKNOWN` | M6; PWA under /m, phone-first with an offline queue (D9). Not a native app. |
| `24.1-03` | Room-status updates. | §24.1 | `P1` | `UNKNOWN` | M6; AIDEA records the status and shows the front office what to update in the PMS. No push to the PMS (D10). |
| `24.1-04` | Consumption recording. | §24.1 | `P1` | `UNKNOWN` | M6; PWA under /m, phone-first with an offline queue (D9). Not a native app. |
| `24.1-05` | Issue and damage reporting. | §24.1 | `P1` | `UNKNOWN` | M6; PWA under /m, phone-first with an offline queue (D9). Not a native app. |
| `24.1-06` | Lost-and-found registration. | §24.1 | `P1` | `UNKNOWN` | M6; PWA under /m, phone-first with an offline queue (D9). Not a native app. |
| `24.1-07` | Photo attachments. | §24.1 | `P1` | `UNKNOWN` | M6; PWA under /m, phone-first with an offline queue (D9). Not a native app. |
| `24.1-08` | Task completion. | §24.1 | `P1` | `UNKNOWN` | M6; PWA under /m, phone-first with an offline queue (D9). Not a native app. |

### 24.2 Maintenance app

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `24.2-01` | Assigned work orders. | §24.2 | `P1` | `UNKNOWN` | M7; PWA under /m (D9). Not a native app. |
| `24.2-02` | Asset QR scanning. | §24.2 | `P1` | `UNKNOWN` | M7; camera QR scanning in the PWA under /m (D9). |
| `24.2-03` | Asset details and service history. | §24.2 | `P1` | `UNKNOWN` | M7; PWA under /m (D9). Not a native app. |
| `24.2-04` | Fault reporting. | §24.2 | `P1` | `UNKNOWN` | M7; PWA under /m (D9). Not a native app. |
| `24.2-05` | Parts and labour recording. | §24.2 | `P1` | `UNKNOWN` | M7; PWA under /m (D9). Not a native app. |
| `24.2-06` | Work-order status updates. | §24.2 | `P1` | `UNKNOWN` | M7; PWA under /m (D9). Not a native app. |
| `24.2-07` | Photo attachments. | §24.2 | `P1` | `UNKNOWN` | M7; PWA under /m (D9). Not a native app. |
| `24.2-08` | Preventive-maintenance checklists. | §24.2 | `P1` | `UNKNOWN` | M7; PWA under /m (D9). Not a native app. |

### 24.3 Management app

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `24.3-01` | KPI dashboard. | §24.3 | `P1` | `UNKNOWN` | M8; delivered as the responsive web dashboard, not a native app (D9). |
| `24.3-02` | Alerts and notifications. | §24.3 | `P1` | `UNKNOWN` | M8; delivered as the responsive web dashboard, not a native app (D9). |
| `24.3-03` | Approval workflows. | §24.3 | `P1` | `UNKNOWN` | M2 approval engine, used from M5; responsive web (D9). |
| `24.3-04` | Purchase-request approvals. | §24.3 | `P1` | `UNKNOWN` | M5; responsive web (D9). |
| `24.3-05` | Maintenance overview. | §24.3 | `P1` | `UNKNOWN` | M7 and the M8 work-order tiles; responsive web (D9). |
| `24.3-06` | Department performance. | §24.3 | `P1` | `UNKNOWN` | M8; delivered as the responsive web dashboard, not a native app (D9). |
| `24.3-07` | Reports. | §24.3 | `P1` | `UNKNOWN` | M8; delivered as the responsive web dashboard, not a native app (D9). |

### 24.4 Guest app or guest web experience

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `24.4-01` | Digital check-in, where integrated and legally supported. | §24.4 | `Out` | `UNKNOWN` | Own PMS is out of scope until a human approves it in writing (guide §2). Check-in is a front-desk function. |
| `24.4-02` | Hotel information. | §24.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `24.4-03` | Digital concierge. | §24.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `24.4-04` | Service requests. | §24.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `24.4-05` | Restaurant and spa bookings. | §24.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `24.4-06` | Room-service requests. | §24.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `24.4-07` | Guest messaging. | §24.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |
| `24.4-08` | Checkout information. | §24.4 | `Seam` | `UNKNOWN` | Leave a seam, build nothing (guide §2). CRM / guest experience; Phase 2 per guide §11. |

## §25 Security, Administration, and Platform Management

| ref | feature | PRD § | phase | classification | notes |
|---|---|---|---|---|---|
| `25-01` | Multi-tenant architecture. | §25 | `P1` | `UNKNOWN` | M1. |
| `25-02` | Multi-property management. | §25 | `P1` | `UNKNOWN` | M1. |
| `25-03` | Multi-company management. | §25 | `P1` | `UNKNOWN` | M1; legal entities under an organisation. |
| `25-04` | Role-based access control (RBAC). | §25 | `P1` | `UNKNOWN` | M1. |
| `25-05` | Fine-grained permissions. | §25 | `P1` | `UNKNOWN` | M1. |
| `25-06` | Organization and property scoping. | §25 | `P1` | `UNKNOWN` | M1. |
| `25-07` | Approval workflows. | §25 | `P1` | `UNKNOWN` | M2 approval engine. |
| `25-08` | Audit logs. | §25 | `P1` | `UNKNOWN` | M1; row-level audit by database trigger (guide 4.4). |
| `25-09` | Record-change history. | §25 | `P1` | `UNKNOWN` | M1. |
| `25-10` | Login and session history. | §25 | `P1` | `UNKNOWN` | M1. |
| `25-11` | Multi-factor authentication. | §25 | `P1` | `UNKNOWN` | M1; TOTP required for roles that administer, approve or see finance (guide 4.5). |
| `25-12` | Session management. | §25 | `P1` | `UNKNOWN` | M1. |
| `25-13` | Optional IP restrictions. | §25 | `P2` | `UNKNOWN` | Not in the guide. Inferred. |
| `25-14` | Backup and recovery procedures. | §25 | `P1` | `UNKNOWN` | M9; a backup and restore drill, performed and documented. |
| `25-15` | Data-retention controls. | §25 | `P1` | `UNKNOWN` | Retention is configuration from day one (guide 4.5); settings and a guest-data deletion routine are proven in M9. |
| `25-16` | GDPR-related data management. | §25 | `P1` | `UNKNOWN` | Data minimisation from M3 (guide 4.5); export, retention and deletion in M9. The product never states compliance. |
| `25-17` | Data export. | §25 | `P1` | `UNKNOWN` | M2 CSV/XLSX export helper on every list; tenant data export in M9. |
| `25-18` | Encryption in transit and at rest. | §25 | `P1` | `UNKNOWN` | M3 encrypts integration credentials with a key held outside the database. Platform-level encryption depends on the hosting setup and is checked in the M9 security review. Inferred. |
| `25-19` | Monitoring and alerting. | §25 | `P1` | `UNKNOWN` | M9; structured logs, error tracking, uptime checks, integration-health monitoring. |
| `25-20` | Disaster-recovery planning. | §25 | `P1` | `UNKNOWN` | M9, with the backup and restore drill. Inferred. |
| `25-21` | System-health dashboard. | §25 | `P1` | `UNKNOWN` | M0 health endpoint, M3 integration health dashboard, M9 uptime checks. |
| `25-22` | User and module administration. | §25 | `P1` | `UNKNOWN` | M1 admin screens for users and roles. Per-property module switches start with the M6 housekeeping task mode. Inferred. |

## Coverage

Generated by a script that parses every `-` bullet under PRD §3 to §25, then checked against an independent count
of bullet lines in the same line range. Both counts and the number of table rows above are equal.

| PRD section | Bullets | By subsection |
|---|---|---|
| §3 Executive Dashboard | 37 | 3.1: 19, 3.2: 9, 3.3: 9 |
| §4 Property Management System (PMS) and Front Office | 48 | 4.1: 15, 4.2: 13, 4.3: 9, 4.4: 11 |
| §5 Housekeeping Management | 29 | 5.1: 14, 5.2: 8, 5.3: 7 |
| §6 Inventory and Consumption Management | 38 | 6.1: 17, 6.2: 7, 6.3: 8, 6.4: 6 |
| §7 Procurement and Supplier Management | 30 | 7.1: 10, 7.2: 13, 7.3: 7 |
| §8 Maintenance and Facility Management | 44 | 8.1: 10, 8.2: 10, 8.3: 7, 8.4: 11, 8.5: 6 |
| §9 Food and Beverage Management | 32 | 9.1: 12, 9.2: 12, 9.3: 8 |
| §10 Linen and Laundry Management | 12 | — |
| §11 Workforce and HR Management | 29 | 11.1: 8, 11.2: 13, 11.3: 8 |
| §12 Finance and Accounting | 39 | 12.1: 8, 12.2: 9, 12.3: 15, 12.4: 7 |
| §13 Revenue and Yield Management | 18 | — |
| §14 Guest Relationship Management (CRM) | 28 | 14.1: 9, 14.2: 10, 14.3: 9 |
| §15 Reputation Management | 11 | — |
| §16 Energy and Utilities Management | 16 | — |
| §17 Spa, Wellness, and Additional Services | 12 | — |
| §18 Events and Conference Management | 12 | — |
| §19 Parking Management | 12 | — |
| §20 Document and Contract Management | 16 | — |
| §21 Compliance, Safety, and Quality Management | 15 | — |
| §22 AI Intelligence and Automation | 32 | 22.1: 8, 22.2: 10, 22.3: 8, 22.4: 6 |
| §23 Integrations and External Systems | 41 | 23.1: 6, 23.2: 6, 23.3: 8, 23.4: 10, 23.5: 11 |
| §24 Mobile Applications | 31 | 24.1: 8, 24.2: 8, 24.3: 7, 24.4: 8 |
| §25 Security, Administration, and Platform Management | 22 | — |
| **Total** | **604** | |

| Phase | Rows |
|---|---|
| `P1` | 269 |
| `Seam` | 238 |
| `Out` | 61 |
| `P2` | 32 |
| `P3` | 4 |
| **Total** | **604** |

| Classification | Rows |
|---|---|
| `UNKNOWN` | 604 |
