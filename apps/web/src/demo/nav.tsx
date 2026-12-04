"use client";

import { Button } from "@aidea/ui";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { kpis } from "./state";
import { useDemo } from "./store";

const SECTIONS = [
  { key: "dashboard", href: "/demo" },
  { key: "inventory", href: "/demo/inventory" },
  { key: "procurement", href: "/demo/procurement" },
  { key: "housekeeping", href: "/demo/housekeeping" },
  { key: "maintenance", href: "/demo/maintenance" },
] as const;

export function DemoNav() {
  const t = useTranslations("Demo.nav");
  const pathname = usePathname();
  const k = kpis(useDemo().state);

  const counts: Record<(typeof SECTIONS)[number]["key"], number> = {
    dashboard: 0,
    inventory: k.lowStock,
    procurement: k.pendingApprovals,
    housekeeping: k.roomsToClean,
    maintenance: k.openWorkOrders,
  };

  return (
    <nav
      aria-label={t("label")}
      className="flex gap-1 overflow-x-auto border-b border-line/30 bg-surface px-2 py-2 md:w-56 md:flex-col md:border-r md:border-b-0 md:px-3 md:py-4"
    >
      {SECTIONS.map(({ key, href }) => {
        const active = pathname === href;
        return (
          <Link
            key={key}
            href={href}
            aria-current={active ? "page" : undefined}
            className={
              "flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-md px-3 text-sm font-medium " +
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 " +
              (active ? "bg-brand-700 text-white" : "text-ink hover:bg-surface-muted")
            }
          >
            {t(key)}
            {counts[key] > 0 ? (
              <span
                className={
                  "rounded-full px-2 text-xs " +
                  (active ? "bg-white/20 text-white" : "bg-surface-muted text-ink")
                }
              >
                {counts[key]}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

const PRODUCTS = ["hotel", "restaurant", "cafe"] as const;

/** The platform's products. Only Hotel exists; the others show where they will sit. */
export function ProductSwitch() {
  const t = useTranslations("Demo.products");

  return (
    <ul aria-label={t("label")} className="flex gap-1">
      {PRODUCTS.map((product) => {
        const active = product === "hotel";
        return (
          <li
            key={product}
            aria-current={active ? "true" : undefined}
            title={active ? undefined : t("soon")}
            className={
              "rounded-md px-2.5 py-1 text-xs font-medium " +
              (active ? "bg-ink text-white" : "border border-dashed border-line text-ink-muted")
            }
          >
            {t(product)}
          </li>
        );
      })}
    </ul>
  );
}

export function ResetButton() {
  const t = useTranslations("Demo");
  const { dispatch } = useDemo();

  return (
    <Button
      variant="secondary"
      onClick={() => {
        dispatch({ type: "reset" });
      }}
    >
      {t("reset")}
    </Button>
  );
}
