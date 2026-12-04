"use client";

import { Button } from "@aidea/ui";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { now, useDemo } from "@/demo/store";
import { Card, PageHeader, Pill, TABLE, TD, TH, useMoney } from "@/demo/ui";

export default function InventoryPage() {
  const t = useTranslations("Demo.inventory");
  const units = useTranslations("Demo.units");
  const locale = useLocale();
  const format = useFormatter();
  const money = useMoney();
  const { state, dispatch } = useDemo();
  const [lowOnly, setLowOnly] = useState(false);

  const items = lowOnly ? state.items.filter((i) => i.onHand < i.min) : state.items;
  const nameOf = (id: string) => state.items.find((i) => i.id === id)?.name[locale] ?? id;

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("description")}
        action={
          <Button
            variant="secondary"
            aria-pressed={lowOnly}
            onClick={() => {
              setLowOnly(!lowOnly);
            }}
          >
            {lowOnly ? t("showAll") : t("showLow")}
          </Button>
        }
      />

      <Card className="overflow-x-auto p-0">
        <table className={TABLE}>
          <thead>
            <tr>
              <th className={TH}>{t("item")}</th>
              <th className={`${TH} text-right`}>{t("onHand")}</th>
              <th className={`${TH} text-right`}>{t("min")}</th>
              <th className={`${TH} text-right`}>{t("value")}</th>
              <th className={TH}>{t("status")}</th>
              <th className={TH}>{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <th scope="row" className={`${TD} font-medium text-ink`}>
                  {item.name[locale]}
                </th>
                <td className={`${TD} text-right tabular-nums`}>
                  {item.onHand} {units(item.unit)}
                </td>
                <td className={`${TD} text-right tabular-nums`}>{item.min}</td>
                <td className={`${TD} text-right tabular-nums`}>
                  {money(item.onHand * item.unitCostMinor)}
                </td>
                <td className={TD}>
                  {item.onHand < item.min ? (
                    <Pill tone="bad">{t("low")}</Pill>
                  ) : (
                    <Pill tone="good">{t("ok")}</Pill>
                  )}
                </td>
                <td className={TD}>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        dispatch({
                          type: "stock/receive",
                          itemId: item.id,
                          quantity: 10,
                          at: now(),
                        });
                      }}
                    >
                      {t("receive")}
                    </Button>
                    <Button
                      variant="secondary"
                      disabled={item.onHand < 1}
                      onClick={() => {
                        dispatch({ type: "stock/issue", itemId: item.id, quantity: 1, at: now() });
                      }}
                    >
                      {t("issue")}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 ? <p className="p-4 text-sm text-ink-muted">{t("noLow")}</p> : null}
      </Card>

      <Card className="mt-5">
        <h2 className="text-base font-semibold text-ink">{t("movements")}</h2>
        {state.movements.length === 0 ? (
          <p className="mt-2 text-sm text-ink-muted">{t("noMovements")}</p>
        ) : (
          <ul className="mt-2 flex flex-col divide-y divide-line/15 text-sm">
            {state.movements.slice(0, 12).map((movement) => (
              <li key={movement.id} className="flex flex-wrap items-center gap-3 py-2">
                <span className="text-ink-muted tabular-nums">
                  {format.dateTime(new Date(movement.at), { timeStyle: "medium" })}
                </span>
                <Pill tone={movement.type === "receipt" ? "good" : "info"}>
                  {t(`type.${movement.type}`)}
                </Pill>
                <span className="font-medium text-ink">{nameOf(movement.itemId)}</span>
                <span className="tabular-nums">{movement.quantity}</span>
                {movement.reference ? (
                  <span className="text-ink-muted">{movement.reference}</span>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
