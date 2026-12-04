import { describe, expect, it } from "vitest";
import { getHealth } from "./get-health";

const now = () => new Date("2026-12-04T10:15:00.000Z");

describe("getHealth", () => {
  it("reports ok when the database answers", async () => {
    const report = await getHealth({ version: "1.2.3", now, pingDatabase: async () => {} });

    expect(report).toEqual({
      status: "ok",
      version: "1.2.3",
      time: "2026-12-04T10:15:00.000Z",
      checks: { database: "ok" },
    });
  });

  it("reports degraded when the database does not answer", async () => {
    const report = await getHealth({
      version: "1.2.3",
      now,
      pingDatabase: () => Promise.reject(new Error("connect ECONNREFUSED 10.0.0.5:5432")),
    });

    expect(report.status).toBe("degraded");
    expect(report.checks.database).toBe("unreachable");
  });

  it("does not leak the connection error", async () => {
    const report = await getHealth({
      version: "1.2.3",
      now,
      pingDatabase: () => Promise.reject(new Error("password authentication failed for app")),
    });

    expect(JSON.stringify(report)).not.toContain("password");
  });

  it("says so when no database is configured instead of claiming it is ok", async () => {
    const report = await getHealth({ version: "1.2.3", now, pingDatabase: undefined });

    expect(report.checks.database).toBe("not_configured");
    expect(report.status).toBe("ok");
  });
});
