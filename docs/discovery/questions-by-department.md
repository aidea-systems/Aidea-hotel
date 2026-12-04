# Interview questions by department

Grouped by the person being interviewed. Ids in brackets point to `docs/OPEN_QUESTIONS.md`: `Q1` to `Q17` are PRD §30, `A1` to `A10` are build guide Appendix A. A question may appear under more than one department when more than one person has part of the answer. Questions without an id are follow-ups; the milestone they serve is in brackets.

Record every answer with the person's role and the date. See [README.md](README.md) for how to run the sessions and for the rule on personal data.

## 1. Owner and general management

1. **[Q1]** Is AIDEA initially an operational extension to OPERA and Leasy, or will it own selected core workflows? Which workflows, if any, would you want AIDEA to take over later?
2. **[Q2]** Which system is the source of truth for reservations, room status, guest profiles, and billing? Is there any of these where two systems disagree today?
3. **[Q5]** Does the client operate one hotel or multiple properties? Are more planned in the next two years?
4. **[Q6]** Are there multiple legal entities? Which entity owns the hotel, which employs the staff, which buys the goods?
5. **[Q7]** Which departments currently use spreadsheets or paper processes? Which of those cost the most time or cause the most errors?
6. **[Q14]** What are the client's reporting requirements? Which reports do you read daily, weekly and monthly, who prepares them, and how long does that take?
7. **[A3]** Which daily OPERA reports do the managers trust today? Can we have a sample of each, with guest data removed?
8. **[A2]** Who administers OPERA at the hotel or at the group, and can they enable integrations, events or scheduled exports for us? Who signs off such a request?
9. **[A1]** What is Leasy at this hotel: vendor, modules in use, who uses it, and what it can export?
10. **[A9]** Who approves purchases today, and up to which amounts?
11. **[Q16]** What data can legally and technically be synchronized? Who is the hotel's contact for data-protection questions, and is there a data-processing agreement template you use with suppliers?
12. Which three numbers would you want on your phone every morning? (M8 tiles)
13. Which decisions do you make today without the numbers you would like to have? (M8, pilot scope)
14. How many rooms, room types, departments and employees does the hotel have? Is it seasonal, and when is it closed? (M3, demo data, M9 load test)
15. What would make the pilot a success for you after three months? (PRD §31, `baseline-metrics.md`)
16. Who at the hotel is our day-to-day contact, and who decides when departments disagree? (pilot organisation)

## 2. Front office

1. **[Q2]** Which system is the source of truth for reservations, room status, guest profiles, and billing? Who is allowed to change a room's status in OPERA, and when?
2. **[A3]** Which daily OPERA reports do the managers trust today? Which do you print or send at the end of the day or after night audit?
3. **[A4]** How do attendants get their room lists now, and who assigns them? Does front office produce the list, or housekeeping?
4. How does the front desk learn that a room is clean and ready? Phone, paper, OPERA, a messaging group? (M6; D10: AIDEA shows what to update and does not push to the PMS)
5. When does the business date change, and who triggers it? What happens to late check-outs and early arrivals around that time? (M3 business date; build guide 4.3)
6. Which room statuses do you use in practice, and what does each mean here? When is a room out of order rather than out of service? (M3 read model)
7. How is a VIP or special-service arrival marked in OPERA, and how does housekeeping find out? (M6 consumption standards, service-level matcher)
8. Which market segments or guest categories does the hotel use in OPERA? (M3 segment codes; M6 standards)
9. How are stayover cleans decided: every day, every n nights, on request? Is there a policy for long stays? (M6 task generation and standards)
10. How do you report a fault in a room to maintenance today? (M7)
11. Where are found items registered and stored? (M6 lost-and-found)

## 3. Housekeeping

1. **[A4]** How do attendants get their room lists now, and who assigns them? On paper, from OPERA, from Leasy, by message?
2. **[Q9]** How are room consumables currently issued and recorded?
3. **[A5]** Are room consumables issued per room, per cart or per floor today, and who records it?
4. **[A6]** Do operational staff have personal phones they may use, shared devices, or neither? How is the Wi-Fi on the floors and in the basement stores?
5. **[A7]** Which languages do housekeeping and maintenance staff read?
6. **[Q15]** Which workflows need mobile or offline support? Where in the building do phones lose signal?
7. **[Q7]** Which departments currently use spreadsheets or paper processes? Which forms and lists does housekeeping keep?
8. **[A1]** What is Leasy at this hotel, as far as housekeeping uses it? What do you do in it each day?
9. Is there a written standard for what goes into each room type per clean (toiletries, water, paper, slippers)? Does it differ for departure and stayover cleans, by number of guests, for VIPs or by season? May we have it? (M6 standards; PRD §6.2)
10. Where are consumables stored: a central store, floor pantries, carts? Who refills pantries and carts, how often, and is it written down? (M4 locations; M6)
11. How many attendants work a typical shift, how many rooms each, and how are floors or sections divided? (M6 assignment by floor, zone or workload)
12. Who inspects rooms, which rooms, and what happens when a room fails inspection? Is there a checklist per room type? (M6 inspections and checklists)
13. How do you know today whether consumption is normal? Has anyone compared what was issued with what should have been used? (M6 variance; baseline metrics)
14. What do attendants do when they find a fault or damage in a room? (M6 issue reporting; M7)
15. How are found items handled, and where is that recorded? (M6 lost-and-found)
16. Would attendants enter consumption per room on a phone if it took a few taps, or is per-cart recording per shift more realistic? (M6 recording mode)
17. Do attendants sign in to any system today? Do they have a work email address? (staff sign-in ADR, M1)
18. Is linen handled by housekeeping, and is it tracked anywhere? (linen is not built in Phase 1; we only need to know where it lives)

## 4. Engineering and maintenance

1. **[Q11]** How are maintenance requests reported and assigned?
2. **[A1]** What is Leasy at this hotel, as far as maintenance uses it? Does it hold assets, work orders or preventive schedules?
3. **[A6]** Do operational staff have personal phones they may use, shared devices, or neither? How is the Wi-Fi in the plant rooms, on the roof and in the basement?
4. **[A7]** Which languages do housekeeping and maintenance staff read?
5. **[Q15]** Which workflows need mobile or offline support?
6. **[Q7]** Which departments currently use spreadsheets or paper processes? What does maintenance keep on paper or in spreadsheets?
7. Is there a list of equipment and installations? What does it contain (location, model, serial number, warranty, supplier), and who keeps it current? (M7 asset register and import)
8. Which equipment has regular servicing or inspections with a due date, and how do you track those dates today? (M7 preventive schedules and expiry reminders)
9. Which work is done by outside contractors, and how are their visits and costs recorded? (M7 external costs)
10. Where are spare parts kept, and is their stock recorded anywhere? Who buys them? (M4 locations; M7 parts from stock; M5)
11. How do you decide priority, and is there a target time for urgent faults? (M7 priority and due time)
12. How many requests arrive in a typical week, and how many are open right now? How many are overdue? (baseline metrics; M9 load test)
13. Who confirms that a repair is done properly? (M7 "verified" state)
14. Would QR labels on equipment be acceptable, and who would stick them on? (M7 QR labels)
15. Do technicians record time spent per job? (M7 labour entries)

## 5. Procurement and stores

1. **[Q8]** Which warehouses and stock locations exist?
2. **[Q10]** How are purchasing requests approved?
3. **[A9]** Who approves purchases today, and up to which amounts? Is it different by department? Who stands in when the approver is away?
4. **[A10]** Are barcodes used on stock items, and are there scanners?
5. **[Q9]** How are room consumables currently issued and recorded, from the store's side?
6. **[A5]** Are room consumables issued per room, per cart or per floor today, and who records it?
7. **[Q7]** Which departments currently use spreadsheets or paper processes? Which stock and purchasing records are kept in spreadsheets?
8. **[A6]** How is the Wi-Fi in the basement stores, and what device would the storekeeper use?
9. Is there an item list today? Roughly how many items, with which details (unit, pack size, supplier, price)? May we have it? (M4 item import)
10. In which unit do you buy each item and in which unit do you issue it (box of 200, single piece)? (M4 unit conversions)
11. How do departments ask the store for goods: a form, a message, verbally? Is the issue written down, and against which department? (M5 internal stock requests; M4 issues; M8 cost by department)
12. How do you decide when and how much to reorder? Are there minimum levels? (M4 min and max; M5 replenishment suggestions)
13. How often is stock counted, by whom, and what happens with differences? (M4 stock counts; baseline metrics)
14. Are goods sometimes issued before the delivery has been entered? (M4 negative stock setting per location)
15. Do any items need lot or expiry tracking? (M4 lots and expiry)
16. How many suppliers do you buy from regularly? Do you have price lists or contracts with them, and do you compare quotes? (M5 suppliers, price lists, quotations)
17. How is an order sent to a supplier: email, phone, a portal? Does the supplier get a document? May we have a sample order? (M5 purchase order PDF and dispatch)
18. What happens at delivery: who checks quantities against the order, and what is signed? How are partial deliveries and returns handled? (M5 goods receipt, returns)
19. Who checks the supplier's invoice against the order and the delivery, and where? (M5 invoice matching)
20. How do you notice that a supplier has raised a price? (M5 price history; baseline metrics)
21. Which consumables must never run out, and how often did that happen last season? (baseline metrics)

## 6. Food and beverage

Phase 1 builds no F&B module, no recipes and no POS. These questions only establish where F&B stock lives and where F&B figures come from.

1. **[Q13]** Which POS systems are used in restaurants and bars? Do they post revenue to OPERA, and how?
2. **[Q8]** Which warehouses and stock locations exist for the kitchen, restaurant and bar? Are they separate from the central store?
3. **[Q7]** Which departments currently use spreadsheets or paper processes? What does F&B track in spreadsheets?
4. Who orders food and beverages: procurement, or the chef and bar manager directly? Does it follow the same approval as other purchases? (M5 scope)
5. Should F&B stock be in the pilot's inventory, or only housekeeping, maintenance and general stores at first? (M4 and pilot scope; an AIDEA human decides)
6. Does the hotel's revenue report already split F&B revenue by outlet? (M3 revenue by department; M8)

## 7. Finance and accounting

1. **[Q12]** Which accounting and payroll systems are used? In-house or with an external accountant?
2. **[A8]** Which valuation method and cost-centre structure does the accountant use, and when does the fiscal year start?
3. **[Q6]** Are there multiple legal entities? Which one is invoiced by suppliers?
4. **[Q10]** How are purchasing requests approved, from finance's side?
5. **[A9]** Who approves purchases today, and up to which amounts?
6. **[Q14]** What are the client's reporting requirements? Which management reports does finance prepare, for whom, and how often?
7. **[A3]** Which daily OPERA reports do the managers trust today? Which figures does finance reconcile against the books?
8. **[Q7]** Which departments currently use spreadsheets or paper processes? Which spreadsheets does finance maintain by hand?
9. **[Q16]** What data can legally and technically be synchronized? Are there retention periods finance must keep to for the records we will hold?
10. May we have the list of cost centres and expense categories? Are they the same as the departments in OPERA? (M8 cost centres; M3 revenue by department)
11. Are budgets set per department and per month? In which format, and may we have last year's? (M8 budgets)
12. When is something a cost in your management reports: when bought, when delivered, when used? (M8 recognition rule; build guide 5.6 assumes stock becomes cost when issued and non-stock purchases on receipt)
13. Can you give us monthly labour and utility totals per department? In which format, and by which day of the following month? (M8 imported totals)
14. Which tax rates apply to the hotel's purchases, and do you want net, tax and gross on purchase documents? (M5; tax rates are data per legal entity)
15. Is everything in euros, or do some suppliers invoice in another currency? (M5; money model)
16. How are supplier invoices recorded and paid today, and do you need to see which are outstanding? (M5 invoice records; M8 tile)
17. When would you consider a month's cost data complete enough to show a profit figure? (M8; build guide 5.6)
18. Do you follow a reporting standard for departmental results that our categories should not contradict? (M8 categories)

## 8. IT and the OPERA administrator

1. **[Q3]** Which version of OPERA is installed? Is it OPERA Cloud or OPERA 5 on-premises, and what is the exact version?
2. **[Q17]** Which integrations are available under the client's current licences and agreements? Which interfaces or integration products are licensed?
3. **[A2]** Who administers OPERA at the hotel or at the group, and can they enable integrations, events or scheduled exports for us? What is the process and how long does it take?
4. **[Q2]** Which system is the source of truth for reservations, room status, guest profiles, and billing? Which other systems already receive data from OPERA, and how?
5. **[Q16]** What data can legally and technically be synchronized? Can exports be produced without guest names, contacts and document data?
6. **[Q13]** Which POS systems are used in restaurants and bars, and how are they connected to OPERA?
7. **[A6]** How is the Wi-Fi on the floors and in the basement stores? Is there a staff network, and may staff devices use it?
8. **[A1]** What is Leasy at this hotel from IT's side: where does it run, who supports it, and what can it export?
9. Which OPERA modules does the hotel use? In particular, is housekeeping task assignment done in OPERA? (FEATURE_CLASSIFICATION; M6 task mode)
10. Is the hotel part of a chain or a multi-property OPERA installation? What is the property code? (M3 connection scope)
11. Which reports or exports can be scheduled to a file, in which formats, and where can they be delivered? (M3 file-import adapter, the guaranteed fallback)
12. Is there a test or non-production OPERA environment we could read from? (M3; M9)
13. If integration access is possible: who is the vendor contact, and can you give us the official documentation for the interfaces the hotel is licensed for? (M3; nothing is coded from memory)
14. Can we have the room list with room number, room type and floor, and the list of room types? (M3 read model; M9 onboarding)
15. Does OPERA give daily statistics per business date: rooms available, sold, out of order, out of service, in-house guests, room revenue, revenue by department? In which report? (M3 daily statistics; M8)
16. Are there rules on where hotel data may be hosted or who may access it, from the group or the owner? (D12; M9 security review)
17. Which devices and browsers do back-office staff use? (M0 to M9 UI support)
18. May AIDEA send email to staff addresses at the hotel's domain, and is there anything we need to set up for delivery? (M2 notifications; M5 order dispatch)

## 9. The person who owns Leasy at the hotel

Nothing is built for Leasy until these are answered (build guide 6.2).

1. **[A1]** What is Leasy at this hotel: vendor, modules in use, who uses it, and what it can export?
2. **[Q4]** What exact functions does the client use in Leasy? Which of them are used every day, and which were bought but are not used?
3. **[Q2]** Is Leasy the source of truth for anything: tasks, room status, assets, work orders?
4. **[Q17]** Which integrations are available under the client's current licences and agreements with the Leasy vendor?
5. **[A4]** Do attendants get their room lists from Leasy, and who assigns them there?
6. **[Q11]** Are maintenance requests reported and assigned in Leasy?
7. Is Leasy connected to OPERA, and in which direction does data flow? (M3; data ownership)
8. Who is the vendor contact, and is there documentation for exports or interfaces? (M3)
9. What do people like about Leasy, and what do they work around? (pilot scope; FEATURE_CLASSIFICATION)
10. Can Leasy export its data to a file: which data, which format, on a schedule or by hand? (M3 file-import fallback)
11. How long is the current contract with the vendor? (Q1; an AIDEA human decides what follows from it)

## Coverage of question ids

| id  | Asked under      | id  | Asked under   |
| --- | ---------------- | --- | ------------- |
| Q1  | 1                | Q15 | 3, 4          |
| Q2  | 1, 2, 8, 9       | Q16 | 1, 7, 8       |
| Q3  | 8                | Q17 | 8, 9          |
| Q4  | 9                | A1  | 1, 3, 4, 8, 9 |
| Q5  | 1                | A2  | 1, 8          |
| Q6  | 1, 7             | A3  | 1, 2, 7       |
| Q7  | 1, 3, 4, 5, 6, 7 | A4  | 2, 3, 9       |
| Q8  | 5, 6             | A5  | 3, 5          |
| Q9  | 3, 5             | A6  | 3, 4, 5, 8    |
| Q10 | 5, 7             | A7  | 3, 4          |
| Q11 | 4, 9             | A8  | 7             |
| Q12 | 7                | A9  | 1, 5, 7       |
| Q13 | 6, 8             | A10 | 5             |
| Q14 | 1, 7             |     |               |
