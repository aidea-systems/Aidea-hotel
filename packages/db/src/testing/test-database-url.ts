/** Connection string of the local Supabase Postgres started by `pnpm db:start`. */
const LOCAL_SUPABASE_URL = "postgresql://postgres:postgres@127.0.0.1:54322/postgres";

/**
 * Database tests only ever run against a local, disposable database. A remote
 * host is refused so a stray DATABASE_URL can never point a test run, which
 * resets and rewrites data, at staging or production.
 */
export function requireTestDatabaseUrl(): string {
  const url = process.env["TEST_DATABASE_URL"] ?? LOCAL_SUPABASE_URL;
  const host = new URL(url).hostname;

  if (host !== "127.0.0.1" && host !== "localhost") {
    throw new Error(
      `TEST_DATABASE_URL points at "${host}". Database tests run only against a local database.`,
    );
  }

  return url;
}
