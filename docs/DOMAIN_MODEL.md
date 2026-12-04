# Domain model

Entities and relationships. Each section says whether it is **built** or **planned**; planned sections restate the shape fixed by `BUILD_GUIDE.md` sections 4 and 5 and are replaced by the real model when the milestone lands.

Last updated: 2026-12-04 (end of M0). Nothing is built yet: M0 creates no tables.

## Tenancy and access (planned, M1)

```mermaid
erDiagram
  ORGANIZATION ||--o{ LEGAL_ENTITY : has
  LEGAL_ENTITY ||--o{ PROPERTY : operates
  PROPERTY ||--o{ DEPARTMENT : has
  PROPERTY ||--o{ LOCATION : contains
  LOCATION ||--o{ LOCATION : "parent of"
  ORGANIZATION ||--o{ ROLE : defines
  ROLE ||--o{ ROLE_PERMISSION : grants
  USER ||--o{ MEMBERSHIP : holds
  MEMBERSHIP }o--|| ROLE : "assigns"
  MEMBERSHIP }o--|| ORGANIZATION : "scoped to"
```

- Organisation is the tenant. Users are global; a Membership grants a Role at a scope: organisation, legal entity, property or department.
- Location is a tree: building, floor, room, store, pantry, cart. A hotel room is a core Location with a hotel-side extension record. Core does not know what a room is.
- Permissions are code-defined strings (`inventory.count.approve`). Roles are per-organisation sets of permissions. Default roles come from PRD §2.
- Every tenant-owned table carries `organization_id`; property-scoped tables also `property_id`.

## Who owns which data (planned, default until discovery says otherwise)

| Data                                                 | Owner                                 | AIDEA                |
| ---------------------------------------------------- | ------------------------------------- | -------------------- |
| Reservations, stays, guests, folios, payments        | PMS                                   | reads the minimum    |
| Room list, room types, room status, daily statistics | PMS                                   | mirrors              |
| Items, stock, suppliers, purchasing                  | AIDEA                                 | owns                 |
| Assets and work orders                               | AIDEA, unless Leasy already does this | owns or mirrors      |
| Cleaning tasks                                       | open question                         | switchable mode      |
| General ledger, payroll                              | accounting and payroll systems        | imported totals only |

## Modules to come

| Module                                                                                    | Package      | Milestone | Shape fixed in      |
| ----------------------------------------------------------------------------------------- | ------------ | --------- | ------------------- |
| Approvals, notifications, alerts, attachments, jobs, outbox, imports, exports             | core         | M2        | guide 4.4, M2 block |
| Integration framework                                                                     | core         | M3        | guide 6.1           |
| PMS adapter, simulator, hotel read model                                                  | hotel        | M3        | guide 6.2           |
| Catalogue, stock ledger, balances, counts                                                 | core         | M4        | guide 5.1           |
| Suppliers, purchasing, receipts, invoice matching                                         | core         | M5        | guide 5.3           |
| Consumption standards (hotel) feeding the expected-consumption and variance engine (core) | hotel + core | M6        | guide 5.2           |
| Housekeeping tasks, inspections, lost and found                                           | hotel        | M6        | guide 5.4           |
| Assets, work orders, preventive schedules                                                 | core         | M7        | guide 5.5           |
| Cost ledger, budgets, metric registry                                                     | core         | M8        | guide 5.6           |
