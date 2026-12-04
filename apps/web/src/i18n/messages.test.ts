import { LOCALES } from "@aidea/core";
import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import hr from "../../messages/hr.json";

type MessageTree = { [key: string]: string | MessageTree };

const catalogues: Record<(typeof LOCALES)[number], MessageTree> = { hr, en };

function flatten(tree: MessageTree, prefix = ""): Map<string, string> {
  const entries = new Map<string, string>();
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") entries.set(path, value);
    else for (const [k, v] of flatten(value, path)) entries.set(k, v);
  }
  return entries;
}

// "hr and en strings exist" is part of the definition of done for every slice
// (build guide section 8). This test is what holds it.
describe("message catalogues", () => {
  it("has a catalogue for every supported locale", () => {
    expect(Object.keys(catalogues).sort()).toEqual([...LOCALES].sort());
  });

  it("has exactly the same keys in Croatian and English", () => {
    const hrKeys = [...flatten(hr).keys()].sort();
    const enKeys = [...flatten(en).keys()].sort();

    expect(hrKeys).toEqual(enKeys);
  });

  it.each(LOCALES)("has no empty message in %s", (locale) => {
    const empty = [...flatten(catalogues[locale])]
      .filter(([, value]) => value.trim() === "")
      .map(([key]) => key);

    expect(empty).toEqual([]);
  });
});
