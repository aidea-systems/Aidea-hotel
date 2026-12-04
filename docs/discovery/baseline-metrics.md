# Baseline sheet for the pilot success metrics

The twelve measures in PRD §31. "Baselines must be collected before implementation", and targets "should be agreed with the client after measuring the current process". This sheet is where both are written down.

## How to fill it in

- Measure each metric once before go-live, using the method described below. Write the value, the date and who supplied it.
- If a metric cannot be measured today, write "not measurable" and why. That is a finding, not a failure: several of these metrics are about visibility the hotel does not have yet.
- Leave the target empty until the baseline exists. Targets are agreed with the hotel by the AIDEA humans.
- Keep the method the same when the metric is measured again after go-live, or the comparison means nothing.
- Estimates from staff are acceptable where no record exists. Mark them "estimate".

## Sheet

| #   | Metric (PRD §31)                                        | Unit                                                                                                                                  | Who provides it                                    | Baseline value | Date measured | Target |
| --- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | -------------- | ------------- | ------ |
| B1  | Reduction in time spent preparing management reports    | hours per month                                                                                                                       | General manager, finance manager, department heads |                |               |        |
| B2  | Reduction in manual spreadsheet updates                 | number of spreadsheets maintained by hand; hours per week                                                                             | Each department head                               |                |               |        |
| B3  | Inventory variance reduction                            | % of counted value (and absolute value) per count                                                                                     | Storekeeper, finance manager                       |                |               |        |
| B4  | Reduction in stock-outs of critical consumables         | stock-out events per month                                                                                                            | Storekeeper, housekeeping manager                  |                |               |        |
| B5  | Improvement in purchasing price visibility              | % of regularly bought items with a recorded current price and price history                                                           | Procurement manager                                |                |               |        |
| B6  | Reduction in overdue maintenance work orders            | number overdue on a given day; % of open requests                                                                                     | Chief engineer                                     |                |               |        |
| B7  | Reduction in average maintenance resolution time        | hours from report to done                                                                                                             | Chief engineer                                     |                |               |        |
| B8  | Improvement in housekeeping task visibility             | % of rooms whose cleaning state is known to the supervisor without asking; minutes of delay before front office knows a room is ready | Housekeeping manager, front office manager         |                |               |        |
| B9  | Improved accuracy of room-consumption cost calculations | cost per occupied room, and the level of detail it can be traced to                                                                   | Housekeeping manager, finance manager              |                |               |        |
| B10 | Improved visibility of department-level operating costs | number of departments with a monthly cost figure; days after month-end until it is available                                          | Finance manager                                    |                |               |        |
| B11 | Reduction in duplicate data entry                       | number of data items typed into more than one place; minutes per day                                                                  | Each department head                               |                |               |        |
| B12 | Integration synchronization success rate                | % of scheduled syncs or file deliveries that complete correctly                                                                       | OPERA administrator, hotel IT                      |                |               |        |

## Method for each metric

### B1. Time spent preparing management reports

- **Measure today:** list every recurring management report (daily, weekly, monthly), who prepares it and how long each preparation takes. Ask the preparer, then watch one being made if possible. Sum to hours per month.
- **Instrument later (M9):** the same list, with each report marked as replaced by an M8 dashboard, scheduled report or export, and the remaining manual time asked again. The system can count scheduled reports delivered; it cannot measure time people no longer spend, so this stays a survey.

### B2. Manual spreadsheet updates

- **Measure today:** inventory of spreadsheets and paper logs per department (from Q7): what it is, who updates it, how often, how long. Count them and sum the weekly time.
- **Instrument later (M9):** the same inventory, each line marked retired, still used or replaced by an AIDEA export. Supporting figure from the system: active users and records created per module per week.

### B3. Inventory variance

- **Measure today:** take the most recent stock count that was compared with expected quantities. Variance = sum of absolute differences valued at cost, divided by the counted value. If counts are never compared with expected stock, record "not measurable" and the date of the last count.
- **Instrument later (M4, reported in M9):** stock-count sessions snapshot expected quantities and post count adjustments, so variance per count, per location and per item comes from the stock ledger.

### B4. Stock-outs of critical consumables

- **Measure today:** agree a short list of critical items with housekeeping and the storekeeper (for example toilet paper, shampoo, bottled water). Ask how many times in the last three months one of them ran out in the central store or on a floor, and how it was noticed. Mark as an estimate unless a log exists.
- **Instrument later (M4, M9):** count of times the available quantity of a critical item reached zero at a location, and of low-stock alerts raised, from the stock ledger and the alert history. Items are flagged as critical in the catalogue.

### B5. Purchasing price visibility

- **Measure today:** take the 50 items bought most often. For how many can procurement show, within a minute, the current price and what was paid six months ago? Record the share, and how they notice a price increase today.
- **Instrument later (M5, M9):** share of active purchased items with a current price-list entry and at least two points of price history; number of unusual-increase flags raised and reviewed.

### B6. Overdue maintenance work orders

- **Measure today:** on one agreed day, count open maintenance requests and how many are older than the time the chief engineer considers acceptable for their priority. If no due dates exist, record open requests older than 7 days and say so.
- **Instrument later (M7, M8):** the "open and overdue work orders" tile, from work orders with a due time. Report the count on the same weekday and the share of open work orders.

### B7. Average maintenance resolution time

- **Measure today:** from the logbook or current tool (data request 13), take one month of requests with a reported time and a completed time and average the difference. Note how many requests had to be left out because a time was missing.
- **Instrument later (M7, M9):** time from work-order creation to "done", and to "verified", from the work-order state history; reported by priority and as a median as well as an average.

### B8. Housekeeping task visibility

- **Measure today:** two observations on an ordinary day. First: at a set time (for example 11:00) ask the supervisor the state of every departure room without phoning anyone; record the share they know. Second: for ten rooms, record the time the attendant finished and the time front office knew the room was ready.
- **Instrument later (M6, M9):** share of cleaning tasks with recorded start and completion times; time from task completion to the PMS room status changing (read back from the PMS, since AIDEA does not write to it). Applies only if the task mode is switched on for the property.

### B9. Accuracy of room-consumption cost calculations

- **Measure today:** ask how consumable cost per occupied room is calculated now. Usual answer: total consumables bought or issued in a month divided by rooms sold. Record the figure, the formula, and the finest level it can be broken down to (hotel, floor, room type, room).
- **Instrument later (M6, M8):** consumable cost per occupied room and per guest from issued or recorded consumption, reconciled to the stock ledger, with expected against actual. Report the level of detail actually recorded (per room, or per attendant or cart). The improvement is traceability, so record both the number and the level.

### B10. Visibility of department-level operating costs

- **Measure today:** for which departments does management receive a monthly cost figure, how many days after month-end, and which cost types does it include (stock used, purchases, maintenance, labour, utilities)?
- **Instrument later (M8, M9):** departments with cost-ledger entries in the month, by cost type, and which types are imported totals. Days until a human declares the month's cost data complete.

### B11. Duplicate data entry

- **Measure today:** in each interview, list the data that is typed into more than one place (for example a delivery entered in a stock spreadsheet and again for accounting; a room status written on paper and entered in OPERA). Count the items and estimate minutes per day.
- **Instrument later (M9):** the same list, re-asked. Be honest about the direction: under D10 AIDEA does not write to the PMS, so room status is still entered in OPERA by hand. This metric can get worse in housekeeping unless the task mode replaces a paper step.

### B12. Integration synchronization success rate

- **Measure today:** there is no AIDEA integration yet, so the baseline is the reliability of what exists: how often do today's exports, interfaces or scheduled reports from OPERA (and Leasy) fail or arrive late, by the administrator's account? If nothing is scheduled, record "no integration; baseline 0 automated syncs".
- **Instrument later (M3, M9):** from the sync log: successful runs divided by scheduled runs per connection, staleness (time since last successful sync), events in the dead-letter queue, and reconciliation reports signed off by a human.

## Notes

- B1, B2 and B11 are survey measures. The system supports them with usage figures but cannot produce them alone.
- B3, B4, B6, B7, B9 and B12 can be produced by the system once the relevant milestone is live, and M9 adds the instrumentation that reports them against this sheet.
- Do not report an improvement for a metric whose baseline was "not measurable". Report that the figure now exists and what it is.
