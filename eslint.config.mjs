import js from "@eslint/js";
import nextPlugin from "@next/eslint-plugin-next";
import prettier from "eslint-config-prettier";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

// Module boundaries (build guide 4.1). The same matrix is enforced a second
// time, including package.json dependencies and relative imports, by
// scripts/check-boundaries.ts.
const FRAMEWORKS = ["next", "next/*", "react", "react/*", "react-dom", "react-dom/*"];
const SUPABASE = ["@supabase/*"];

function forbid(patterns, message) {
  return { "no-restricted-imports": ["error", { patterns: [{ group: patterns, message }] }] };
}

export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/dist/**",
      "**/coverage/**",
      "**/next-env.d.ts",
      "playwright-report/**",
      "test-results/**",
      "supabase/**",
      ".claude/**",
    ],
  },

  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
      "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
    },
  },
  {
    files: ["**/*.{js,mjs,cjs}"],
    ...tseslint.configs.disableTypeChecked,
    languageOptions: {
      ...tseslint.configs.disableTypeChecked.languageOptions,
      globals: globals.node,
    },
  },

  // --- Module boundaries ----------------------------------------------------
  {
    files: ["packages/core/**/*.{ts,tsx}"],
    rules: forbid(
      ["@aidea/hotel", "@aidea/hotel/*", "@aidea/ui", "@aidea/ui/*", ...FRAMEWORKS, ...SUPABASE],
      "Core is framework-free and must never import Hotel, UI, Next.js, React or Supabase (build guide 4.1, D3).",
    ),
  },
  {
    files: ["packages/hotel/**/*.{ts,tsx}"],
    rules: forbid(
      ["@aidea/ui", "@aidea/ui/*", ...FRAMEWORKS, ...SUPABASE],
      "Hotel domain logic is framework-free: no UI, Next.js, React or Supabase imports (D3).",
    ),
  },
  {
    files: ["packages/db/**/*.{ts,tsx}"],
    rules: forbid(
      ["@aidea/core", "@aidea/hotel", "@aidea/ui", "@aidea/*/*", ...FRAMEWORKS, ...SUPABASE],
      "The db package sits below every other package and imports none of them.",
    ),
  },
  {
    files: ["packages/ui/**/*.{ts,tsx}"],
    rules: forbid(
      ["@aidea/core", "@aidea/hotel", "@aidea/db", "@aidea/*/*", "next", "next/*", ...SUPABASE],
      "UI components are presentational: no domain, database, Next.js or Supabase imports.",
    ),
  },

  // --- React, accessibility, i18n --------------------------------------------
  {
    files: ["apps/web/**/*.{ts,tsx}", "packages/ui/**/*.{ts,tsx}"],
    plugins: { react, "react-hooks": reactHooks, "jsx-a11y": jsxA11y },
    languageOptions: { globals: globals.browser },
    settings: { react: { version: "detect" } },
    rules: {
      ...react.configs.flat.recommended.rules,
      ...react.configs.flat["jsx-runtime"].rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.strict.rules,
      "react/prop-types": "off",
      // No string literals in components: every visible string comes from the
      // hr and en message catalogues (build guide section 8).
      "react/jsx-no-literals": [
        "error",
        { noStrings: true, ignoreProps: true, allowedStrings: ["+", "−", "×", "·"] },
      ],
    },
  },
  {
    files: ["apps/web/**/*.{ts,tsx}"],
    plugins: { "@next/next": nextPlugin },
    settings: { next: { rootDir: "apps/web" } },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
    },
  },

  // --- Tests -----------------------------------------------------------------
  {
    files: ["**/*.test.{ts,tsx}", "e2e/**/*.ts"],
    rules: {
      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/no-empty-function": "off",
    },
  },

  prettier,
);
