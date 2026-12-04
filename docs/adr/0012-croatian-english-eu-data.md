# ADR 0012: Croatian and English UI, tenant data in the EU

- **Status:** Accepted (given by build guide)
- **Date:** 2026-12-04
- **Decision id:** D12
- **Agreed by:** given by the build guide

## Context

The pilot client is a hotel in Croatia. Its staff work in Croatian, and some operational staff may not read Croatian well (build guide §8; `docs/OPEN_QUESTIONS.md`, A7). The AIDEA team and later clients need English. The hotel's data includes personal data of staff and a minimal set of reservation data, so the GDPR applies (PRD §29.2).

Adding a second language to a finished UI means touching every screen. Moving data between regions after go-live is a migration project.

## Decision

- The UI is in Croatian (the default) and English from the first screen.
- Tenant data stays in the EU: database, auth, file storage, backups, logs that contain tenant data, and any service that processes it.

## Consequences

- No string literals in components. Every user-visible string has an `hr` and an `en` entry before a slice counts as done (build guide §8).
- Dates, numbers and currency follow Croatian formats under the `hr` locale.
- Language is a per-user setting, so one shared device can serve staff who read different languages.
- More languages for operational staff may be needed. Adding a locale must be a matter of adding messages, not code.
- Documents sent outside the system have their own language rule: purchase orders are generated in Croatian (M5), acceptance scripts are written in Croatian (M9).
- Every new external service needs a check of where it stores and processes data. A dependency that moves data outside the EU is a stop-and-ask item (build guide 9.5). This covers email delivery, error tracking, uptime monitoring and any later AI provider.
- Core must not assume Croatia. Tax rates, currencies and formats are data (build guide §10).
- This decision keeps data in the EU. It does not make the product or the hotel compliant with any regulation, and the product must never say so.

## Alternatives considered

- **Croatian only, English later.** Less work per screen now, a full pass over every screen later, and no English for the team's own demos.
- **English only.** Not usable by the pilot's operational staff.
- **Region left open per tenant.** Useful for non-EU clients one day. There are none, and it would complicate every service choice now.

## Enforced by

- A test that the `hr` and `en` message files contain the same keys (M0).
- A lint rule against string literals in components — not yet enforced, due in M2 with the complete message scaffolding.
- Region of each service: checked by hand when the service is added and recorded in `docs/DECISIONS.md`; reviewed again in the M9 security checklist.
