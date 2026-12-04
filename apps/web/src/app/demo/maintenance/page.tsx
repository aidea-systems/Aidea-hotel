"use client";

import { Button, TextField } from "@aidea/ui";
import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { nextWorkOrderStatus, type Priority, type WorkOrderStatus } from "@/demo/state";
import { useDemo } from "@/demo/store";
import { Card, PageHeader, Pill, TABLE, TD, TH, type Tone } from "@/demo/ui";

const STATUS_TONE: Record<WorkOrderStatus, Tone> = {
  new: "bad",
  assigned: "warn",
  in_progress: "info",
  done: "info",
  verified: "good",
};

const PRIORITY_TONE: Record<Priority, Tone> = { low: "neutral", normal: "info", high: "bad" };
const PRIORITIES: readonly Priority[] = ["low", "normal", "high"];

const SELECT =
  "min-h-11 rounded-md border border-line bg-surface px-3 text-base text-ink " +
  "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-700";

export default function MaintenancePage() {
  const t = useTranslations("Demo.maintenance");
  const locale = useLocale();
  const { state, dispatch } = useDemo();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState(state.rooms[0]?.number ?? "");
  const [priority, setPriority] = useState<Priority>("normal");
  const locationId = useId();
  const priorityId = useId();

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />

      <Card>
        <h2 className="text-base font-semibold text-ink">{t("report")}</h2>
        <form
          className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_auto_auto] sm:items-end"
          onSubmit={(event) => {
            event.preventDefault();
            dispatch({ type: "workorder/report", title, location, priority });
            setTitle("");
          }}
        >
          <TextField
            label={t("what")}
            value={title}
            required
            onChange={(event) => {
              setTitle(event.target.value);
            }}
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor={locationId} className="text-sm font-medium text-ink">
              {t("where")}
            </label>
            <select
              id={locationId}
              className={SELECT}
              value={location}
              onChange={(event) => {
                setLocation(event.target.value);
              }}
            >
              {state.rooms.map((room) => (
                <option key={room.number} value={room.number}>
                  {t("room", { number: room.number })}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={priorityId} className="text-sm font-medium text-ink">
              {t("priorityLabel")}
            </label>
            <select
              id={priorityId}
              className={SELECT}
              value={priority}
              onChange={(event) => {
                setPriority(event.target.value as Priority);
              }}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {t(`priority.${p}`)}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit">{t("submit")}</Button>
        </form>
      </Card>

      <Card className="mt-5 overflow-x-auto p-0">
        <table className={TABLE}>
          <thead>
            <tr>
              <th className={TH}>{t("number")}</th>
              <th className={TH}>{t("what")}</th>
              <th className={TH}>{t("where")}</th>
              <th className={TH}>{t("priorityLabel")}</th>
              <th className={TH}>{t("statusLabel")}</th>
              <th className={TH}>{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {state.workOrders.map((order) => {
              const next = nextWorkOrderStatus(order.status);
              return (
                <tr key={order.id}>
                  <th scope="row" className={`${TD} font-medium whitespace-nowrap text-ink`}>
                    {order.number}
                  </th>
                  <td className={TD}>{order.title[locale]}</td>
                  <td className={TD}>{t("room", { number: order.location })}</td>
                  <td className={TD}>
                    <Pill tone={PRIORITY_TONE[order.priority]}>
                      {t(`priority.${order.priority}`)}
                    </Pill>
                  </td>
                  <td className={TD}>
                    <Pill tone={STATUS_TONE[order.status]}>{t(`status.${order.status}`)}</Pill>
                  </td>
                  <td className={TD}>
                    {next ? (
                      <Button
                        variant="secondary"
                        onClick={() => {
                          dispatch({ type: "workorder/advance", id: order.id });
                        }}
                      >
                        {t(`advance.${next}`)}
                      </Button>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </>
  );
}
