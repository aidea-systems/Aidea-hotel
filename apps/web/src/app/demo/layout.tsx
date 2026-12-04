import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { LanguageSwitch } from "@/components/language-switch";
import { DemoNav, ProductSwitch, ResetButton } from "@/demo/nav";
import { DemoProvider } from "@/demo/store";

export default async function DemoLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("Demo");

  return (
    <DemoProvider>
      <div className="flex min-h-dvh flex-col">
        <header className="border-b border-line/30 bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-bold tracking-wide text-ink">{t("platform")}</p>
              <ProductSwitch />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ResetButton />
              <LanguageSwitch />
            </div>
          </div>
          <p role="note" className="bg-notice-bg px-4 py-1.5 text-xs text-notice-ink sm:px-6">
            {t("banner")}
          </p>
        </header>

        <div className="flex flex-1 flex-col md:flex-row">
          <DemoNav />
          <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
        </div>
      </div>
    </DemoProvider>
  );
}
