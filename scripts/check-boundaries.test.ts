import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { findViolations } from "./check-boundaries";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const temporaryRoots: string[] = [];

/** Builds a throwaway repository layout from a map of relative path to file content. */
function fixture(files: Record<string, string>): string {
  const root = mkdtempSync(join(tmpdir(), "aidea-boundaries-"));
  temporaryRoots.push(root);
  for (const [path, content] of Object.entries(files)) {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
  return root;
}

afterEach(() => {
  for (const root of temporaryRoots.splice(0)) rmSync(root, { recursive: true, force: true });
});

describe("module boundaries", () => {
  it("hold in this repository", () => {
    expect(findViolations(repositoryRoot)).toEqual([]);
  });

  it("rejects Core importing Hotel", () => {
    const root = fixture({
      "packages/core/src/index.ts": 'import { rooms } from "@aidea/hotel";\nexport { rooms };\n',
    });

    expect(findViolations(root)).toEqual([
      {
        file: "packages/core/src/index.ts",
        message: 'imports "@aidea/hotel", which packages/core is not allowed to depend on',
      },
    ]);
  });

  it("rejects Core declaring Hotel as a dependency", () => {
    const root = fixture({
      "packages/core/package.json": JSON.stringify({
        name: "@aidea/core",
        dependencies: { "@aidea/hotel": "workspace:*" },
      }),
    });

    expect(findViolations(root).map((v) => v.file)).toEqual(["packages/core/package.json"]);
  });

  it("rejects a relative import that reaches into another package", () => {
    const root = fixture({
      "packages/core/src/index.ts": 'export * from "../../hotel/src/index";\n',
    });

    expect(findViolations(root)).toEqual([
      {
        file: "packages/core/src/index.ts",
        message: 'relative import "../../hotel/src/index" leaves packages/core',
      },
    ]);
  });

  it("rejects framework imports in domain packages, including dynamic imports", () => {
    const root = fixture({
      "packages/core/src/a.ts": 'import { cookies } from "next/headers";\nexport { cookies };\n',
      "packages/hotel/src/b.ts": 'export const load = () => import("react");\n',
      "packages/db/src/c.ts": 'import { createClient } from "@supabase/supabase-js";\n',
    });

    expect(findViolations(root).map((v) => v.file)).toEqual([
      "packages/core/src/a.ts",
      "packages/hotel/src/b.ts",
      "packages/db/src/c.ts",
    ]);
  });

  it("rejects importing another package's internals", () => {
    const root = fixture({
      "apps/web/src/page.ts": 'import { x } from "@aidea/core/src/secret";\nexport { x };\n',
    });

    expect(findViolations(root)[0]?.message).toContain("entry point");
  });

  it("accepts the allowed directions", () => {
    const root = fixture({
      "packages/hotel/src/index.ts": 'import { a } from "@aidea/core";\nexport { a };\n',
      "packages/core/src/index.ts": 'import { b } from "@aidea/db";\nexport { b };\n',
      "apps/web/src/page.tsx":
        'import { c } from "@aidea/hotel";\nimport "react";\nexport { c };\n',
      "apps/worker/src/main.ts": 'import { d } from "@aidea/hotel";\nexport { d };\n',
    });

    expect(findViolations(root)).toEqual([]);
  });
});
