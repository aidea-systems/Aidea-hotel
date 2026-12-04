"use client";

import { Button } from "@aidea/ui";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { consumptionVariance, expectedConsumption, type Room, type RoomStatus } from "@/demo/state";
import { now, useDemo } from "@/demo/store";
import { Card, PageHeader, Pill, TABLE, TD, TH, type Tone } from "@/demo/ui";

const TONE: Record<RoomStatus, Tone> = {
  dirty: "bad",
  in_progress: "warn",
  clean: "info",
  inspected: "good",
};

export default function HousekeepingPage() {
  const t = useTranslations("Demo.housekeeping");
  const locale = useLocale();
  const { state, dispatch } = useDemo();
  const [selected, setSelected] = useState<string | null>(null);
  const [actual, setActual] = useState<Record<string, number>>({});

  const room = state.rooms.find((r) => r.number === selected);
  const nameOf = (id: string) => state.items.find((i) => i.id === id)?.name[locale] ?? id;
  const variance = consumptionVariance(state);

  function select(next: Room) {
    setSelected(next.number);
    setActual(expectedConsumption(next));
  }

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />

      <div className="grid gap-5 lg:grid-cols-[1fr_22rem]">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {state.rooms.map((r) => (
            <li key={r.number}>
              <button
                type="button"
                aria-pressed={r.number === selected}
                onClick={() => {
                  select(r);
                }}
                className={
                  "flex w-full flex-col items-start gap-1.5 rounded-lg border bg-surface p-3 text-left shadow-sm " +
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 " +
                  (r.number === selected
                    ? "border-brand-700 ring-2 ring-brand-700"
                    : "border-line/30")
                }
              >
                <span className="text-lg font-semibold text-ink">
                  {t("room", { number: r.number })}
                </span>
                <span className="text-xs text-ink-muted">
                  {t(`type.${r.type}`)} · {t("occupants", { count: r.occupants })}
                </span>
                <Pill tone={TONE[r.status]}>{t(`status.${r.status}`)}</Pill>
              </button>
            </li>
          ))}
        </ul>

        <Card>
          {room ? (
            <>
              <h2 className="text-base font-semibold text-ink">
                {t("room", { number: room.number })}
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                {t(`cleaning.${room.cleaning}`)} · {t(`status.${room.status}`)}
              </p>

              {room.status === "dirty" || room.status === "in_progress" ? (
                <>
                  <h3 className="mt-4 text-sm font-semibold text-ink">{t("consumption")}</h3>
                  <p className="text-xs text-ink-muted">{t("consumptionHint")}</p>
                  <ul className="mt-2 flex flex-col gap-2">
                    {Object.entries(expectedConsumption(room)).map(([itemId, expected]) => {
                      const value = actual[itemId] ?? expected;
                      const name = nameOf(itemId);
                      return (
                        <li
                          key={itemId}
                          className="flex items-center justify-between gap-2 text-sm"
                        >
                          <span className="text-ink">{name}</span>
                          <span className="flex items-center gap-2">
                            <Button
                              variant="secondary"
                              aria-label={t("less", { item: name })}
                              disabled={value < 1}
                              onClick={() => {
                                setActual({ ...actual, [itemId]: value - 1 });
                              }}
                            >
                              −
                            </Button>
                            <span className="w-6 text-center font-semibold tabular-nums">
                              {value}
                            </span>
                            <Button
                              variant="secondary"
                              aria-label={t("more", { item: name })}
                              onClick={() => {
                                setActual({ ...actual, [itemId]: value + 1 });
                              }}
                            >
                              +
                            </Button>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-4 flex gap-2">
                    {room.status === "dirty" ? (
                      <Button
                        variant="secondary"
                        onClick={() => {
                          dispatch({ type: "room/start", room: room.number });
                        }}
                      >
                        {t("start")}
                      </Button>
                    ) : null}
                    <Button
                      onClick={() => {
                        dispatch({ type: "room/complete", room: room.number, actual, at: now() });
                      }}
                    >
                      {t("complete")}
                    </Button>
                  </div>
                </>
              ) : null}

              {room.status === "clean" ? (
                <div className="mt-4">
                  <Button
                    onClick={() => {
                      dispatch({ type: "room/inspect", room: room.number });
                    }}
                  >
                    {t("inspect")}
                  </Button>
                </div>
              ) : null}

              {room.status === "inspected" ? (
                <p className="mt-4 text-sm text-ink-muted">{t("ready")}</p>
              ) : null}
            </>
          ) : (
            <p className="text-sm text-ink-muted">{t("pick")}</p>
          )}
        </Card>
      </div>

      <Card className="mt-5 overflow-x-auto">
        <h2 className="text-base font-semibold text-ink">{t("variance")}</h2>
        {variance.length === 0 ? (
          <p className="mt-2 text-sm text-ink-muted">{t("noVariance")}</p>
        ) : (
          <table className={`${TABLE} mt-2`}>
            <thead>
              <tr>
                <th className={TH}>{t("item")}</th>
                <th className={`${TH} text-right`}>{t("expected")}</th>
                <th className={`${TH} text-right`}>{t("actual")}</th>
                <th className={`${TH} text-right`}>{t("difference")}</th>
              </tr>
            </thead>
            <tbody>
              {variance.map((row) => {
                const difference = row.actual - row.expected;
                return (
                  <tr key={row.itemId}>
                    <th scope="row" className={`${TD} font-medium text-ink`}>
                      {nameOf(row.itemId)}
                    </th>
                    <td className={`${TD} text-right tabular-nums`}>{row.expected}</td>
                    <td className={`${TD} text-right tabular-nums`}>{row.actual}</td>
                    <td className={`${TD} text-right`}>
                      <Pill tone={difference === 0 ? "good" : "warn"}>
                        {difference > 0 ? `+${difference}` : String(difference)}
                      </Pill>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Card>
    </>
  );
}
