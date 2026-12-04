import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("Loading");

  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <p role="status" className="text-sm text-ink-muted">
        {t("label")}
      </p>
    </main>
  );
}
