/**
 * `not_configured` is reported as such and never folded into `ok`: a missing
 * source is shown as missing (build guide section 1, property 1).
 */
export type DependencyStatus = "ok" | "unreachable" | "not_configured";

export interface HealthReport {
  status: "ok" | "degraded";
  version: string;
  /** ISO 8601 timestamp in UTC. */
  time: string;
  checks: {
    database: DependencyStatus;
  };
}

export interface HealthDependencies {
  version: string;
  now: () => Date;
  /** Resolves when the database answers; `undefined` when no database is configured. */
  pingDatabase: (() => Promise<void>) | undefined;
}

export async function getHealth(deps: HealthDependencies): Promise<HealthReport> {
  const database = await checkDependency(deps.pingDatabase);

  return {
    status: database === "unreachable" ? "degraded" : "ok",
    version: deps.version,
    time: deps.now().toISOString(),
    checks: { database },
  };
}

async function checkDependency(ping: (() => Promise<void>) | undefined): Promise<DependencyStatus> {
  if (ping === undefined) return "not_configured";
  try {
    await ping();
    return "ok";
  } catch {
    // The cause is deliberately not returned: connection errors can carry
    // host names and credentials, and this report is served without sign-in.
    return "unreachable";
  }
}
