// Module-boundary check (build guide 4.1). Part of `pnpm verify`.
//
// ESLint already rejects forbidden imports in source files. This script is the
// second line: it also catches a forbidden workspace dependency in a
// package.json, and a relative import that reaches into another package.
//
// Run with: node scripts/check-boundaries.ts

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

interface Rule {
  /** Workspace packages this one may import. */
  workspace: readonly string[];
  /** Third-party import prefixes this one must not use. */
  forbidden: readonly string[];
}

const FRAMEWORKS = ["next", "react", "react-dom"];
const SUPABASE = ["@supabase/"];

/** Who may import whom. Anything not listed for a package is a violation. */
export const RULES: Readonly<Record<string, Rule>> = {
  "packages/core": { workspace: ["@aidea/db"], forbidden: [...FRAMEWORKS, ...SUPABASE] },
  "packages/hotel": {
    workspace: ["@aidea/core", "@aidea/db"],
    forbidden: [...FRAMEWORKS, ...SUPABASE],
  },
  "packages/db": { workspace: [], forbidden: [...FRAMEWORKS, ...SUPABASE] },
  "packages/ui": { workspace: [], forbidden: ["next", ...SUPABASE] },
  "apps/web": {
    workspace: ["@aidea/core", "@aidea/db", "@aidea/hotel", "@aidea/ui"],
    forbidden: [],
  },
  "apps/worker": {
    workspace: ["@aidea/core", "@aidea/db", "@aidea/hotel"],
    forbidden: [...FRAMEWORKS],
  },
};

export interface Violation {
  file: string;
  message: string;
}

const SOURCE_FILE = /\.(ts|tsx|mts|js|mjs|jsx)$/;
const SKIPPED_DIRECTORIES = new Set(["node_modules", ".next", "dist", "coverage"]);

// import x from "y" / export x from "y" / import "y" / import("y") / require("y")
const IMPORT_SPECIFIER =
  /(?:\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*|\bimport\s+)(["'])([^"'\n]+)\1/g;

function sourceFiles(directory: string): string[] {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return SKIPPED_DIRECTORIES.has(entry.name) ? [] : sourceFiles(path);
    return SOURCE_FILE.test(entry.name) ? [path] : [];
  });
}

function importsOf(source: string): string[] {
  return [...source.matchAll(IMPORT_SPECIFIER)].flatMap((match) => (match[2] ? [match[2]] : []));
}

function matchesPrefix(specifier: string, prefix: string): boolean {
  if (prefix.endsWith("/")) return specifier.startsWith(prefix);
  return specifier === prefix || specifier.startsWith(`${prefix}/`);
}

function workspaceName(specifier: string): string | undefined {
  return /^@aidea\/[^/]+/.exec(specifier)?.[0];
}

function checkSpecifier(specifier: string, packagePath: string, rule: Rule): string | undefined {
  const workspace = workspaceName(specifier);
  if (workspace !== undefined) {
    if (specifier !== workspace) {
      return `imports "${specifier}": import a package through its entry point, not its internals`;
    }
    return rule.workspace.includes(workspace)
      ? undefined
      : `imports "${specifier}", which ${packagePath} is not allowed to depend on`;
  }

  const forbidden = rule.forbidden.find((prefix) => matchesPrefix(specifier, prefix));
  return forbidden === undefined
    ? undefined
    : `imports "${specifier}": ${packagePath} must stay free of "${forbidden}"`;
}

export function findViolations(rootDirectory: string): Violation[] {
  const violations: Violation[] = [];

  for (const [packagePath, rule] of Object.entries(RULES)) {
    const packageRoot = resolve(rootDirectory, packagePath);
    const display = (file: string) => relative(rootDirectory, file).split(sep).join("/");

    // 1. Declared dependencies.
    const manifestPath = join(packageRoot, "package.json");
    if (existsSync(manifestPath)) {
      const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as {
        name?: string;
        dependencies?: Record<string, string>;
        devDependencies?: Record<string, string>;
      };
      const declared = Object.keys({ ...manifest.dependencies, ...manifest.devDependencies });

      for (const dependency of declared) {
        if (dependency === manifest.name) continue;
        const problem = checkSpecifier(dependency, packagePath, rule);
        // A UI package may declare react; only source imports of sub-paths matter there.
        if (problem !== undefined && !problem.includes("entry point")) {
          violations.push({ file: display(manifestPath), message: `package.json ${problem}` });
        }
      }
    }

    // 2. Imports in source files.
    for (const file of sourceFiles(packageRoot)) {
      for (const specifier of importsOf(readFileSync(file, "utf8"))) {
        if (specifier.startsWith(".")) {
          const target = resolve(dirname(file), specifier);
          const escapes = relative(packageRoot, target).startsWith("..");
          if (escapes) {
            violations.push({
              file: display(file),
              message: `relative import "${specifier}" leaves ${packagePath}`,
            });
          }
          continue;
        }

        const problem = checkSpecifier(specifier, packagePath, rule);
        if (problem !== undefined) violations.push({ file: display(file), message: problem });
      }
    }
  }

  return violations;
}

if (import.meta.main) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const violations = findViolations(root);

  if (violations.length === 0) {
    console.log(`Module boundaries hold across ${Object.keys(RULES).length} packages.`);
  } else {
    for (const violation of violations) console.error(`${violation.file}: ${violation.message}`);
    console.error(`\n${violations.length} module-boundary violation(s).`);
    process.exitCode = 1;
  }
}
