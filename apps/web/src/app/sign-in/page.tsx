import { Button, TextField } from "@aidea/ui";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { LanguageSwitch } from "@/components/language-switch";

export default async function SignInPage() {
  const t = await getTranslations("SignIn");
  const app = await getTranslations("App");

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-sm font-semibold tracking-wide text-ink">{app("name")}</p>
        <LanguageSwitch />
      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-16">
        <div className="w-full max-w-sm rounded-lg border border-line/30 bg-surface p-6 shadow-sm">
          <h1 className="text-xl font-semibold text-ink">{t("title")}</h1>
          <p className="mt-1 text-sm text-ink-muted">{t("subtitle")}</p>

          {/* Sign-in itself is M1 (Supabase Auth, MFA). M0 ships the screen only. */}
          <p
            role="status"
            className="mt-4 rounded-md bg-notice-bg px-3 py-2 text-sm text-notice-ink"
          >
            {t("unavailable")}
          </p>

          <form className="mt-5 flex flex-col gap-4">
            <TextField label={t("email")} name="email" type="email" autoComplete="username" />
            <TextField
              label={t("password")}
              name="password"
              type="password"
              autoComplete="current-password"
            />
            <Button type="submit" disabled>
              {t("submit")}
            </Button>
          </form>

          <Link
            href="/demo"
            className="mt-4 flex min-h-11 items-center justify-center rounded-md bg-brand-700 px-4 text-sm font-medium text-white hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            {t("openDemo")}
          </Link>
        </div>
      </main>
    </div>
  );
}
