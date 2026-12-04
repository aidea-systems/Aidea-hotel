import { getTranslations } from "next-intl/server";
import Link from "next/link";

export default async function NotFoundPage() {
  const t = await getTranslations("Errors");

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-xl font-semibold text-ink">{t("notFoundTitle")}</h1>
      <p className="text-sm text-ink-muted">{t("notFoundDescription")}</p>
      <Link
        href="/sign-in"
        className="text-sm font-medium text-brand-700 underline underline-offset-4"
      >
        {t("backToSignIn")}
      </Link>
    </main>
  );
}
