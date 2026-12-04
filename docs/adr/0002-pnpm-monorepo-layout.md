# ADR 0002: pnpm monorepo and package layout

- **Status:** Accepted (given by build guide)
- **Date:** 2026-12-04
- **Decision id:** D2
- **Agreed by:** given by the build guide

## Context

Core must stay reusable by other AIDEA products, and nothing hotel-specific may leak into it (build guide §1, property 3). A rule like that does not survive if it lives only in people's heads. Package boundaries give the rule something a tool can check.

## Decision

One pnpm workspace with this layout:

| Path             | Holds                                                                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/web`       | Next.js application: back office and the `/m` PWA                                                                                           |
| `apps/worker`    | Long-running Node process for jobs and event delivery                                                                                       |
| `packages/core`  | Reusable domain: identity, tenancy, permissions, catalogue, inventory, procurement, assets, finance, notifications, integrations, reporting |
| `packages/hotel` | Hotel domain: rooms, PMS read model, housekeeping, consumption standards                                                                    |
| `packages/db`    | Database access, generated types, transaction and request-context helpers                                                                   |
| `packages/ui`    | Shared UI components                                                                                                                        |
| `supabase/`      | Migrations, configuration and seed data, at the repository root                                                                             |

Dependency direction: `packages/core` never imports `packages/hotel`. Hotel may import Core. Apps may import any package. Packages never import apps.

## Consequences

- "Is this hotel-specific?" has to be answered for every new piece of code. A hotel room becomes a Core Location plus a hotel-side extension record (build guide 4.1), which is more work than one table.
- Hotel features that need Core behaviour must go through Core's exported commands, queries and events, or through a generic engine fed by hotel rules. Sometimes that means extending Core first.
- Extracting Core for AIDEA Cafe later is a packaging job, not a rewrite.
- A workspace needs shared tool configuration, and some tools need extra setup to follow workspace packages.

## Alternatives considered

- **A single Next.js application with folders.** Simpler to start. Folder conventions are easy to cross by accident and hard to check.
- **Separate repositories for Core and Hotel.** The strongest boundary, but it adds versioning and release coordination before Core has a second consumer.
- **Feature-based packages (one per module).** Finer boundaries, many more packages to wire up. Can be done later inside `packages/core` if needed.

## Enforced by

- A module-boundary check that fails when `packages/core` imports `packages/hotel` or when a package imports an app. It runs in lint and in `pnpm verify`, locally and in CI (M0).
- Package manifests: `packages/core` does not list `packages/hotel` as a dependency.
