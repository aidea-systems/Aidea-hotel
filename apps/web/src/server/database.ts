import { createDatabase, type Database } from "@aidea/db";

const globalForDatabase = globalThis as typeof globalThis & { __aideaDatabase?: Database };

/**
 * The process-wide connection pool, or `undefined` when DATABASE_URL is not
 * set. Kept on `globalThis` so development hot reloads do not open a new pool
 * on every change.
 */
export function getDatabase(): Database | undefined {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return undefined;

  globalForDatabase.__aideaDatabase ??= createDatabase({ connectionString });
  return globalForDatabase.__aideaDatabase;
}
