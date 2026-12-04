import { Kysely, PostgresDialect, sql } from "kysely";
import pg from "pg";
import type { DB } from "./generated/types";

export type Database = Kysely<DB>;

export interface DatabaseOptions {
  /** Direct Postgres connection string (decision D4). Never the service-role key. */
  connectionString: string;
  maxConnections?: number;
}

/**
 * Creates a Kysely instance on a direct Postgres connection pool.
 *
 * `numeric` and `int8` columns arrive as strings: node-postgres does not parse
 * them, and we keep it that way so no money or quantity value ever passes
 * through a JavaScript float (build guide 4.3).
 */
export function createDatabase(options: DatabaseOptions): Database {
  const pool = new pg.Pool({
    connectionString: options.connectionString,
    max: options.maxConnections ?? 10,
    // Fail fast instead of hanging a request when the database is away.
    connectionTimeoutMillis: 5_000,
  });

  return new Kysely<DB>({ dialect: new PostgresDialect({ pool }) });
}

/** Resolves when the database answers a trivial query; rejects otherwise. */
export async function pingDatabase(db: Database): Promise<void> {
  await sql`select 1`.execute(db);
}
