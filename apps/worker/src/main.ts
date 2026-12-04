import { runWorker, type LogEntry } from "./worker";

// One JSON object per line. Never log secrets or personal data (build guide 4.5).
function log(entry: LogEntry): void {
  const line = JSON.stringify({ time: new Date().toISOString(), ...entry });
  if (entry.level === "error") console.error(line);
  else console.log(line);
}

const controller = new AbortController();

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    log({ level: "info", event: "worker.signal", signal });
    controller.abort();
  });
}

try {
  await runWorker({ signal: controller.signal, log });
} catch (error) {
  log({
    level: "error",
    event: "worker.crashed",
    message: error instanceof Error ? error.message : "unknown error",
  });
  process.exitCode = 1;
}
