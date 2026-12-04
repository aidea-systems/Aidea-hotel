import { resolveLocale } from "@aidea/core";
import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import type hrMessages from "../../messages/hr.json";
import { LOCALE_COOKIE } from "./locale-cookie";

export default getRequestConfig(async () => {
  const store = await cookies();
  const locale = resolveLocale(store.get(LOCALE_COOKIE)?.value);
  const catalogue = (await import(`../../messages/${locale}.json`)) as {
    default: typeof hrMessages;
  };

  return { locale, messages: catalogue.default };
});
