// AIDEA Core: shared by Hotel, Cafe and Club.
// Nothing in this package may know about rooms, guests, reservations or housekeeping,
// and nothing here may import @aidea/hotel (build guide 4.1, enforced by lint and
// scripts/check-boundaries.mjs).

export { DEFAULT_LOCALE, LOCALES, isLocale, resolveLocale, type Locale } from "./i18n/locales";
export {
  getHealth,
  type DependencyStatus,
  type HealthDependencies,
  type HealthReport,
} from "./health/get-health";
