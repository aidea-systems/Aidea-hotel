"use client";

import { Button } from "@aidea/ui";
import { useLocale, useTranslations } from "next-intl";
import { lowStockItems, requestTotalMinor, type RequestStatus } from "@/demo/state";
import { now, useDemo } from "@/demo/store";
import { Card, PageHeader, Pill, TABLE, TD, TH, useMoney, type Tone } from "@/demo/ui";

const TONE: Record<RequestStatus, Tone> = {
  pending: "warn",
  approved: "info",
  ordered: "info",
  received: "good",
  rejected: "bad",
};

export default function ProcurementPage() {
  const t = useTranslations("Demo.procurement");
  const locale = useLocale();
  const money = useMoney();
  const { state, dispatch } = useDemo();

  const low = lowStockItems(state).length;
  const nameOf = (id: string) => state.items.find((i) => i.id === id)?.name[locale] ?? id;

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("description")}
        action={
          <Button
            onClick={() => {
              dispatch({ type: "request/suggest" });
            }}
          >
            {t("suggest")}
          </Button>
        }
      />

      <p className="mb-3 text-sm text-ink-muted">{t("lowCount", { count: low })}</p>

      <Card className="overflow-x-auto p-0">
        <table className={TABLE}>
          <thead>
            <tr>
              <th className={TH}>{t("number")}</th>
              <th className={TH}>{t("lines")}</th>
              <th className={`${TH} text-right`}>{t("total")}</th>
              <th className={TH}>{t("statusLabel")}</th>
              <th className={TH}>{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {state.requests.map((request) => (
              <tr key={request.id}>
                <th scope="row" className={`${TD} font-medium whitespace-nowrap text-ink`}>
                  {request.number}
                </th>
                <td className={TD}>
                  <ul>
                    {request.lines.map((line) => (
                      <li key={line.itemId}>
                        {line.quantity} × {nameOf(line.itemId)}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className={`${TD} text-right tabular-nums`}>
                  {money(requestTotalMinor(request))}
                </td>
                <td className={TD}>
                  <Pill tone={TONE[request.status]}>{t(`status.${request.status}`)}</Pill>
                </td>
                <td className={TD}>
                  <div className="flex gap-2">
                    {request.status === "pending" ? (
                      <>
                        <Button
                          onClick={() => {
                            dispatch({ type: "request/approve", id: request.id });
                          }}
                        >
                          {t("approve")}
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() => {
                            dispatch({ type: "request/reject", id: request.id });
                          }}
                        >
                          {t("reject")}
                        </Button>
                      </>
                    ) : null}
                    {request.status === "approved" ? (
                      <Button
                        onClick={() => {
                          dispatch({ type: "request/order", id: request.id });
                        }}
                      >
                        {t("order")}
                      </Button>
                    ) : null}
                    {request.status === "ordered" ? (
                      <Button
                        onClick={() => {
                          dispatch({ type: "request/receive", id: request.id, at: now() });
                        }}
                      >
                        {t("receive")}
                      </Button>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
