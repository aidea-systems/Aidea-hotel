import { afterEach, describe, expect, it, vi } from "vitest";
import { runWorker, type LogEntry } from "./worker";

afterEach(() => {
  vi.useRealTimers();
});

function events(entries: LogEntry[]): string[] {
  return entries.map((entry) => entry.event);
}

describe("runWorker", () => {
  it("runs until it is asked to stop, then stops cleanly", async () => {
    const entries: LogEntry[] = [];
    const controller = new AbortController();

    const finished = runWorker({ signal: controller.signal, log: (e) => entries.push(e) });
    expect(events(entries)).toEqual(["worker.started"]);

    controller.abort();
    await finished;

    expect(events(entries)).toEqual(["worker.started", "worker.stopped"]);
  });

  it("stops immediately when the signal is already aborted", async () => {
    const entries: LogEntry[] = [];

    await runWorker({ signal: AbortSignal.abort(), log: (e) => entries.push(e) });

    expect(events(entries)).toEqual(["worker.started", "worker.stopped"]);
  });

  it("reports a heartbeat on the configured interval and none after stopping", async () => {
    vi.useFakeTimers();
    const entries: LogEntry[] = [];
    const controller = new AbortController();

    const finished = runWorker({
      signal: controller.signal,
      log: (e) => entries.push(e),
      heartbeatMs: 1_000,
    });

    vi.advanceTimersByTime(2_500);
    expect(events(entries).filter((e) => e === "worker.heartbeat")).toHaveLength(2);

    controller.abort();
    await finished;
    vi.advanceTimersByTime(5_000);

    expect(events(entries).filter((e) => e === "worker.heartbeat")).toHaveLength(2);
  });
});
