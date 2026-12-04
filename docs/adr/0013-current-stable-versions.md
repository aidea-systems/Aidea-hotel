# ADR 0013: Current stable versions, verified against documentation

- **Status:** Accepted (given by build guide)
- **Date:** 2026-12-04
- **Decision id:** D13
- **Agreed by:** given by the build guide

## Context

Most of the code is written by Claude Code. A model's memory of a library can be a version or two behind the release it is installing, and frameworks in this stack change their APIs between major versions. Code written from memory against an outdated API can compile and still be wrong. Each added dependency is also something to keep patched and something a licence or data-location problem can hide in.

## Decision

- Use the current stable version of each dependency at the time it is added.
- Check a library's API against its current documentation, or against the types and README of the installed version, before writing code that uses it.
- Record each new runtime dependency in `docs/DECISIONS.md` with one line of justification.

## Consequences

- Looking up documentation takes time on every new library. That time is part of the work.
- "Current stable" is limited by compatibility between tools. The newest release of one package may not be supported by another yet. When that happens, pin the newest version the toolchain supports, record why, and record the condition for lifting the pin.
- **Found on 2026-12-04:** `typescript@latest` is 7.0.2, but typescript-eslint 8.74 declares support for TypeScript `<6.1.0`. The repository therefore pins TypeScript 6.0.x until typescript-eslint supports TypeScript 7. The pin and the condition for removing it are recorded in `docs/DECISIONS.md`.
- Versions are pinned through the lockfile, so every machine and CI install the same thing. Upgrades are deliberate commits.
- The dependency list in `docs/DECISIONS.md` gives the M9 dependency audit a starting point.
- A dependency that costs money, has an unusual licence or moves data outside the EU is a stop-and-ask item, whatever its version (build guide 9.5).
- Vendor integrations follow a stricter form of the same rule: no endpoint, payload or auth flow is written from memory (build guide 6.3, §10).

## Alternatives considered

- **Use the versions the model knows best.** Fewer surprises while writing, and a codebase that starts out of date.
- **Always take the newest release, including pre-releases.** Earliest access to fixes, at the price of unstable tooling.
- **No dependency record.** Less paperwork. The audit in M9 would then start from the lockfile with no reasons attached.

## Enforced by

- A committed lockfile and a frozen-lockfile install in CI (M0).
- The typecheck and build in `pnpm verify`, which fail on an API that does not exist in the installed version (M0).
- The dependency record is a convention checked in review; a script that compares runtime dependencies in the manifests with `docs/DECISIONS.md` is not yet enforced, due by M9 with the dependency audit.
