// PreToolUse hook: a migration that has been committed is never edited
// (build guide section 10). Add a new migration instead.
//
// Blocks Edit/Write on any file under supabase/migrations/ that git already
// tracks. A new migration, and one created in this working tree that has not
// been staged or committed yet, can still be written and corrected.
//
// Protocol: reads the hook JSON on stdin; exit 2 blocks the tool call and
// sends stderr back to Claude.

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { isAbsolute, relative, resolve } from "node:path";

const input = JSON.parse(readFileSync(0, "utf8"));
const file = input.tool_input?.file_path ?? input.tool_input?.notebook_path;
if (typeof file !== "string") process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR ?? input.cwd ?? process.cwd();
const target = resolve(root, file);
const insideMigrations = (() => {
  const rel = relative(resolve(root, "supabase", "migrations"), target);
  return rel !== "" && !rel.startsWith("..") && !isAbsolute(rel);
})();

if (!insideMigrations || !existsSync(target)) process.exit(0);

const tracked = spawnSync("git", ["ls-files", "--error-unmatch", "--", target], {
  cwd: root,
  encoding: "utf8",
});

// status 0: tracked. status 1: exists but untracked. Anything else (git
// missing, not a repository): we cannot tell, so treat the file as immutable.
if (tracked.status === 1) process.exit(0);

process.stderr.write(
  `Blocked: ${relative(root, target)} is an existing migration and must not be edited. ` +
    "Create a new migration with `pnpm db:new <name>` that corrects it.\n",
);
process.exit(2);
