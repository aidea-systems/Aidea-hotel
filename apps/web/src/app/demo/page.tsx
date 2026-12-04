"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { kpis } from "@/demo/state";
import { useDemo } from "@/demo/store";
import { Card, PageHeader, Pill, useMoney } from "@/demo/ui";

export default function DashboardPage() {
  const t = useTranslations("Demo.dashboard");
  const money = useMoney();
  const k = kpis(useDemo().state);

  const tiles = [
    { label: t("occupancy"), value: `${k.occupancyPercent} %`, hint: t("source.pms") },
    {
      label: t("rooms"),
      value: `${k.roomsOccupied} / ${k.roomsTotal}`,
      hint: t("source.pms"),
    },
    { label: t("adr"), value: money(k.adrMinor), hint: t("source.pms") },
    { label: t("revpar"), value: money(k.revParMinor), hint: t("source.pms") },
    {
      label: t("inventoryValue"),
      value: money(k.inventoryValueMinor),
      hint: t("source.stock"),
      href: "/demo/inventory",
    },
    {
      label: t("openOrders"),
      value: String(k.openOrders),
      hint: t("source.procurement"),
      href: "/demo/procurement",
    },
    {
      label: t("roomsToClean"),
      value: String(k.roomsToClean),
      hint: t("source.housekeeping"),
      href: "/demo/housekeeping",
    },
    {
      label: t("openWorkOrders"),
      value: String(k.openWorkOrders),
      hint: t("source.maintenance"),
      href: "/demo/maintenance",
    },
  ];

  const alerts = [
    { count: k.lowStock, text: t("alerts.lowStock"), href: "/demo/inventory" },
    { count: k.pendingApprovals, text: t("alerts.pendingApprovals"), href: "/demo/procurement" },
    { count: k.openWorkOrders, text: t("alerts.openWorkOrders"), href: "/demo/maintenance" },
  ].filter((alert) => alert.count > 0);

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((tile) => {
          const body = (
            <Card className="h-full">
              <p className="text-xs font-medium text-ink-muted">{tile.label}</p>
              <p className="mt-1 text-2xl font-semibold text-ink">{tile.value}</p>
              <p className="mt-2 text-xs text-ink-muted">{tile.hint}</p>
            </Card>
          );
          return tile.href ? (
            <Link
              key={tile.label}
              href={tile.href}
              className="rounded-lg focus-visible:outline-2 focus-visible:outline-brand-700"
            >
              {body}
            </Link>
          ) : (
            <div key={tile.label}>{body}</div>
          );
        })}
      </div>

      <Card className="mt-5">
        <h2 className="text-base font-semibold text-ink">{t("alerts.title")}</h2>
        {alerts.length === 0 ? (
          <p className="mt-2 text-sm text-ink-muted">{t("alerts.none")}</p>
        ) : (
          <ul className="mt-2 flex flex-col gap-2">
            {alerts.map((alert) => (
              <li key={alert.href}>
                <Link
                  href={alert.href}
                  className="flex min-h-11 items-center gap-3 rounded-md px-2 text-sm text-ink hover:bg-surface-muted"
                >
                  <Pill tone="warn">{alert.count}</Pill>
                  {alert.text}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
