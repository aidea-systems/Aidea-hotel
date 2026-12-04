import { getHealth } from "@aidea/core";
import { pingDatabase } from "@aidea/db";
import { getDatabase } from "@/server/database";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  const database = getDatabase();

  const report = await getHealth({
    version: process.env.APP_VERSION ?? "0.0.0-dev",
    now: () => new Date(),
    pingDatabase: database ? () => pingDatabase(database) : undefined,
  });

  return Response.json(report, {
    status: report.status === "ok" ? 200 : 503,
    headers: { "cache-control": "no-store" },
  });
}
