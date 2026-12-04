import { sql } from "kysely";
import { afterAll, describe, expect, it } from "vitest";
import { createDatabase, pingDatabase } from "./client";
import { requireTestDatabaseUrl } from "./testing/test-database-url";

// Database tests run against a real Postgres with the migrations applied
// (build guide section 8). There is no mocked database anywhere in this repo.
const db = createDatabase({ connectionString: requireTestDatabaseUrl(), maxConnections: 2 });

afterAll(async () => {
  await db.destroy();
});

describe("database connection", () => {
  it("answers a ping", async () => {
    await expect(pingDatabase(db)).resolves.toBeUndefined();
  });

  it("is Postgres 15 or newer", async () => {
    const result = await sql<{ version: number }>`
      select current_setting('server_version_num')::int as version
    `.execute(db);

    expect(result.rows[0]?.version).toBeGreaterThanOrEqual(150000);
  });

  it("returns numeric values as strings, never as floats", async () => {
    const result = await sql<{ amount: unknown }>`
      select 0.1::numeric(18,6) + 0.2::numeric(18,6) as amount
    `.execute(db);

    expect(result.rows[0]?.amount).toBe("0.300000");
  });
});
