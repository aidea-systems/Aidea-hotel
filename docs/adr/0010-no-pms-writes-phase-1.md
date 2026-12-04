# ADR 0010: AIDEA never writes to the PMS in Phase 1

- **Status:** Accepted — awaiting human confirmation
- **Date:** 2026-12-04
- **Decision id:** D10 ⚑
- **Agreed by:** given by the build guide; confirmation by the AIDEA developers pending

## Context

The hotel's PMS owns reservations, guests, folios and room status (build guide §1, §6.4; PRD §28). AIDEA complements it. Writing to the PMS depends on licences, interface availability and validation that discovery has not done: the OPERA product and version are unconfirmed (PRD §30 Q3) and so is what the hotel's agreements allow (Q17). A wrong write to a live PMS can affect guests and billing.

## Decision

In Phase 1 AIDEA only reads from the PMS. Where AIDEA knows something the PMS should reflect, it shows staff what to update in the PMS and does not push the change.

Example: when an attendant marks a room clean, AIDEA records it and shows the front office that the room status should be updated (build guide 5.4).

## Consequences

- No risk of AIDEA corrupting reservations, folios or room status.
- The integration needs fewer permissions from the hotel and the vendor, which should shorten discovery.
- Staff update room status in two places: AIDEA for the task and the PMS for the status. This is manual work the product otherwise aims to remove, and the hotel may push back on it.
- Room status shown in AIDEA mirrors the PMS and may lag behind what the attendant just did, until someone updates the PMS and the change is read back. Screens must show which system a status came from and when.
- The adapter interface still declares a "can write room status" capability (build guide 6.2), so a later decision to allow writes changes an adapter, not the domain.
- Reversing this decision needs a human's written approval (build guide §2), a new ADR and a validation plan with the hotel.

## Alternatives considered

- **Write room status back to the PMS from the start.** Removes the double entry. Not possible to commit to before the product, version, licences and interfaces are known.
- **AIDEA owns room status and the PMS mirrors it.** Contradicts the default data ownership and PRD §30 Q2, which is unanswered.

## Enforced by

- The PMS adapter interface in Phase 1 exposes read operations only; no adapter implements a write (M3).
- Review checklist item: any outbound call that changes PMS state is a finding (build guide §10, "Never write to the PMS in Phase 1").
- A test that the simulator adapter receives no write calls during the scripted housekeeping day — not yet enforced, due in M6.
