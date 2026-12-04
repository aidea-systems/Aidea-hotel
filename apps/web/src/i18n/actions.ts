"use server";

import { isLocale } from "@aidea/core";
import { cookies } from "next/headers";
import { LOCALE_COOKIE } from "./locale-cookie";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

/** Form action behind the language switch. Ignores anything that is not a supported locale. */
export async function setLocale(formData: FormData): Promise<void> {
  const locale = formData.get("locale");
  if (!isLocale(locale)) return;

  const store = await cookies();
  store.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: ONE_YEAR_IN_SECONDS,
    sameSite: "lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });
}
