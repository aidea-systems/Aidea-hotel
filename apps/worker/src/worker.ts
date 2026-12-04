export interface LogEntry {
  level: "info" | "error";
  event: string;
  [field: string]: unknown;
}

export interface WorkerOptions {
  /** Aborting this signal asks the worker to finish and stop. */
  signal: AbortSignal;
  log: (entry: LogEntry) => void;
  /** How often the worker reports that it is alive. */
  heartbeatMs?: number;
}

/**
 * The long-running background process (decision D8).
 *
 * M0 gives it a lifecycle only: start, heartbeat, graceful stop. The
 * Postgres-backed job queue and the outbox dispatcher plug in here in M2.
 * Resolves once the signal is aborted and the worker has stopped.
 */
export async function runWorker(options: WorkerOptions): Promise<void> {
  const { signal, log, heartbeatMs = 60_000 } = options;

  log({ level: "info", event: "worker.started" });

  await new Promise<void>((resolve) => {
    if (signal.aborted) {
      resolve();
      return;
    }

    const heartbeat = setInterval(() => {
      log({ level: "info", event: "worker.heartbeat" });
    }, heartbeatMs);

    signal.addEventListener(
      "abort",
      () => {
        clearInterval(heartbeat);
        resolve();
      },
      { once: true },
    );
  });

  log({ level: "info", event: "worker.stopped" });
}
