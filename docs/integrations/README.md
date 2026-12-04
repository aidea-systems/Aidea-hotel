# Integrations

One mapping document per external system. The document is written before the adapter (`BUILD_GUIDE.md` 6.3).

| System                  | Document         | State                                                                                             |
| ----------------------- | ---------------- | ------------------------------------------------------------------------------------------------- |
| PMS simulator           | `simulator.md`   | Due in M3                                                                                         |
| File import (CSV, XLSX) | `file-import.md` | Due in M3                                                                                         |
| Oracle OPERA            | `opera.md`       | Due in M3 as a skeleton. Product and version are not confirmed (`OPEN_QUESTIONS.md` Q3, Q17, A2). |
| Leasy                   | none             | Nothing until discovery says what it is and how it exports data (Q4, A1).                         |

## What a mapping document contains

1. The source of every statement: which official document, sandbox or export it was taken from, and the date. Nothing from memory.
2. What the system owns and what AIDEA reads (the default ownership table is in guide 6.4).
3. Capabilities the adapter declares: reads room status, emits change events, provides daily statistics, and so on.
4. Field mapping: source field, AIDEA field, type, unit, and any transformation.
5. Which guest data is read. Only the minimum in guide 4.5: no names, contact details, identity documents or payment data.
6. How change is detected, rate limits, and how reconciliation is done.
7. What is not known yet, with the id of the open question.

AIDEA does not write to the PMS in Phase 1 (decision D10).
