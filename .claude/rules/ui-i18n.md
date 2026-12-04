---
paths:
  - "apps/web/**/*.{ts,tsx,css,json}"
  - "packages/ui/**/*.{ts,tsx}"
---

# UI and i18n

- No string literals in components. Every visible string is a key in `apps/web/messages/hr.json` and `apps/web/messages/en.json`, added to both in the same change. Lint (`react/jsx-no-literals`) and the catalogue parity test enforce it. Croatian is the default.
- Dates, numbers and currency go through next-intl formatters, so the hr locale gets Croatian formats. No hand-built date or number strings.
- Server actions and route handlers are thin: authenticate, build the context, call one command or query from `@aidea/core` or `@aidea/hotel`, map the result. No domain logic in `apps/web`.
- The browser never reads or writes tables (D5). The browser Supabase client is for the auth session and signed-URL uploads only. The service-role key is never used on a request path.
- Hiding a button is a convenience, never a control. The command checks the permission.
- Every screen has loading, empty, error and no-permission states.
- A number on screen shows its period, as-of time and source. A missing or stale source says so and shows no number. Never a placeholder value outside the demo tenant.
- Back office: desktop-first, keyboard-friendly, dense tables with filters, CSV or XLSX export on every list. WCAG AA.
- `/m`: phone-first, touch targets at least 44px, almost no typing, icons and short labels, optimistic and queued for bad Wi-Fi.
- `packages/ui` is presentational: text arrives through props already translated; no data access, no `next/*`, no workspace imports.
- Check next-intl and Next.js APIs against the installed version's types or current docs, not memory (D13).
