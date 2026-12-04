import { createDatabase, pingDatabase } from "../client";
import { requireTestDatabaseUrl } from "./test-database-url";

/**
 * Runs once before the database test project. If the database is not there the
 * run fails here with one clear message. It is never skipped: a database suite
 * that silently does not run would report green without proving anything.
 */
export default async function setup(): Promise<void> {
  const url = requireTestDatabaseUrl();
  const db = createDatabase({ connectionString: url, maxConnections: 1 });

  try {
    await pingDatabase(db);
  } catch (cause) {
    const { host } = new URL(url);
    throw new Error(
      `Database tests need a local Postgres at ${host}, and it did not answer. ` +
        "Start it with `pnpm db:start` (requires Docker), then run `pnpm db:reset`.",
      { cause },
    );
  } finally {
    await db.destroy();
  }
}
