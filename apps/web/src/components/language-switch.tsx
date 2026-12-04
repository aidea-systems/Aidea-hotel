import { LOCALES } from "@aidea/core";
import { getLocale, getTranslations } from "next-intl/server";
import { setLocale } from "@/i18n/actions";

/**
 * A plain form, so it works before JavaScript loads and on slow connections.
 * Each language is labelled in its own language and marked with `lang`.
 */
export async function LanguageSwitch() {
  const t = await getTranslations("LanguageSwitch");
  const current = await getLocale();

  return (
    <form action={setLocale} aria-label={t("label")} className="flex gap-1">
      {LOCALES.map((locale) => {
        const active = locale === current;
        return (
          <button
            key={locale}
            type="submit"
            name="locale"
            value={locale}
            lang={locale}
            aria-current={active ? "true" : undefined}
            className={
              "min-h-11 rounded-md px-3 text-sm font-medium focus-visible:outline-2 " +
              "focus-visible:outline-offset-2 focus-visible:outline-brand-700 " +
              (active ? "bg-brand-700 text-white" : "text-ink hover:bg-surface-muted")
            }
          >
            {t(locale)}
          </button>
        );
      })}
    </form>
  );
}
