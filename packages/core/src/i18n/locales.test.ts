import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, LOCALES, isLocale, resolveLocale } from "./locales";

describe("locales", () => {
  it("defaults to Croatian and offers English (D12)", () => {
    expect(DEFAULT_LOCALE).toBe("hr");
    expect(LOCALES).toEqual(["hr", "en"]);
  });

  it("recognises only supported locales", () => {
    expect(isLocale("hr")).toBe(true);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("de")).toBe(false);
    expect(isLocale("HR")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
    expect(isLocale(42)).toBe(false);
  });

  it("falls back to the default for missing or unsupported values", () => {
    expect(resolveLocale("en")).toBe("en");
    expect(resolveLocale("de")).toBe("hr");
    expect(resolveLocale("")).toBe("hr");
    expect(resolveLocale(null)).toBe("hr");
    expect(resolveLocale(undefined)).toBe("hr");
  });
});
