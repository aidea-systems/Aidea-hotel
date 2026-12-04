// Seeds the local database with the demo tenants (build guide section 7).
//
// There is nothing to seed before M1 creates the tenancy tables. The command
// exists from M0 so that `pnpm db:seed` is a stable entry point: it says what
// it did, and it exits non-zero rather than pretending to have seeded data.

console.error(
  "pnpm db:seed: no seed data exists yet. The demo tenant arrives with M1 (tenancy) and M3 (PMS simulator).",
);
process.exitCode = 1;
