# Discovery kit

Material for Phase 0 (PRD §27): finding out how the pilot hotel works today, before the build depends on guesses. The AIDEA humans run discovery. Development is not blocked by it: M0 to M2 need no client answers, and from M3 everything PMS-related is built against a simulator and file imports (build guide §2).

| File                                                     | Use                                                           |
| -------------------------------------------------------- | ------------------------------------------------------------- |
| [questions-by-department.md](questions-by-department.md) | Interview questions, grouped by the person you are talking to |
| [data-requests.md](data-requests.md)                     | Files and exports to ask the hotel for                        |
| [baseline-metrics.md](baseline-metrics.md)               | The PRD §31 success metrics, to be measured before go-live    |

## What discovery has to produce

From PRD §27, Phase 0:

1. The OPERA product, version and configuration, and which modules and licences the hotel has.
2. What Leasy is at this hotel and how it is used.
3. Existing integrations, and which system owns each kind of data.
4. How each department works today, including spreadsheets and paper.
5. The pain points, in the staff's own words.
6. Which interfaces, exports and permissions are available to us.
7. An agreed pilot scope with measurable outcomes.

Until an answer arrives, the build uses the defaults in the build guide: one property, one legal entity, the PMS owns reservations, guests, folios and room status, and AIDEA never writes to the PMS.

## How to run the interviews

- **One department head per session, 45 to 60 minutes.** Ask to see the work, not only to hear about it: the spreadsheet, the paper form, the report printed every morning.
- **Start with their day.** "Walk me through yesterday" gets better answers than "what are your requirements".
- **Ask for the artefact.** When someone mentions a list, a form or a report, ask for a copy and note it in `data-requests.md`.
- **Write down numbers and names.** "The GM approves anything over about 500 euros" is an answer. "There is an approval process" is not.
- **Record who answered and when.** Every answer goes into the repository with a name, a role and a date.
- **Separate what they do from what they wish.** Mark wishes as wishes. Phase 1 scope is fixed by the build guide; wishes go to the AIDEA humans.
- **Do not promise features or dates.** In particular, do not say AIDEA will write to OPERA, replace Leasy or make the hotel compliant with anything.
- **Each question carries an id** (`Q1` to `Q17` from PRD §30, `A1` to `A10` from the build guide). Keep the id with the answer. Questions without an id are follow-ups that help build a specific milestone.

### Personal data

We do not want guest names, contact details, identity documents or payment data, in notes or in files (build guide 4.5). If someone shows a screen or a report with guest data, do not photograph it. Ask for exports with those columns removed; `data-requests.md` says so for each request. If a file arrives with guest data in it anyway, do not put it in the repository and tell the AIDEA humans.

Real hotel data and real credentials never go to Claude Code without a human deciding so (build guide 9.5).

## What to bring back

1. Answers, each tagged with its question id, the person's role and the date.
2. The files listed in `data-requests.md`, or a note of who will send them and when.
3. Baseline values for `baseline-metrics.md`, with how each was measured.
4. A list of everything the staff said they already do in OPERA or Leasy. This is what turns `UNKNOWN` into `EXISTING` in the feature matrix.
5. Anything that contradicts a default in the build guide.

## How answers reach the build

1. Start a Claude Code session and paste the "Discovery answers arrived" prompt from build guide §12, followed by the answers.
2. Claude Code updates `docs/OPEN_QUESTIONS.md` (status, answer, who, date) and `docs/FEATURE_CLASSIFICATION.md` (classification and evidence for each affected row).
3. Claude Code then reports which decisions in build guide §3, which ADRs and which milestone scopes the answers change, and proposes the edits. No code changes in that session.
4. The humans approve or reject the proposed changes. Approved changes to decisions are recorded in `docs/DECISIONS.md` and, where a decision is replaced, in a new ADR.
5. If a Phase 1 feature turns out to be `EXISTING`, it is not built. The read path from the existing system is built instead (build guide §2).

A data source counts as validated only when a human signs off a reconciliation report for it (build guide 5.6). Discovery answers tell us where to read from. They do not validate the numbers.
