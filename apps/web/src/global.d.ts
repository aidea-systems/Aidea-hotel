import type { Locale } from "@aidea/core";
import type messages from "../messages/hr.json";

// Makes message keys and the locale type-checked everywhere next-intl is used.
declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
