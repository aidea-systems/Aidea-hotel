/** UI languages supported from the first screen (decision D12). */
export const LOCALES = ["hr", "en"] as const;

export type Locale = (typeof LOCALES)[number];

/** Croatian is the default; English is the alternative. */
export const DEFAULT_LOCALE: Locale = "hr";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Returns the given locale when it is supported, otherwise the default. */
export function resolveLocale(value: string | null | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}
