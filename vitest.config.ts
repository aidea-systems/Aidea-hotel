import { defineConfig } from "vitest/config";

const DB_TESTS = ["packages/*/src/**/*.db.test.ts", "apps/*/src/**/*.db.test.ts"];

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "unit",
          environment: "node",
          include: [
            "packages/*/src/**/*.test.{ts,tsx}",
            "apps/*/src/**/*.test.{ts,tsx}",
            "scripts/**/*.test.ts",
          ],
          exclude: ["**/node_modules/**", "**/*.db.test.ts"],
        },
      },
      {
        // Runs against the real local Postgres (build guide section 8).
        // The global setup fails the run if the database is not reachable.
        test: {
          name: "db",
          environment: "node",
          include: DB_TESTS,
          globalSetup: ["packages/db/src/testing/global-setup.ts"],
          fileParallelism: false,
        },
      },
    ],
  },
});
