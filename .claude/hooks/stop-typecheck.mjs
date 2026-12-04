// Stop hook: Claude does not finish a turn while the typecheck fails.
//
// Protocol: reads the hook JSON on stdin; exit 2 keeps Claude working and
// sends stderr back to it. When `stop_hook_active` is true Claude is already
// continuing because of this hook, so we let it stop to avoid an endless loop.

import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
if (input.stop_hook_active) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR ?? input.cwd ?? process.cwd();
const result = spawnSync("pnpm typecheck", { cwd: root, shell: true, encoding: "utf8" });

if (result.status === 0) process.exit(0);

const output = `${result.stdout ?? ""}${result.stderr ?? ""}`.slice(-6000);
process.stderr.write(`pnpm typecheck failed. Fix these errors before finishing:\n${output}\n`);
process.exit(2);
