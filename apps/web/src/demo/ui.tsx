"use client";

import { useFormatter } from "next-intl";
import type { ReactNode } from "react";

export type Tone = "neutral" | "good" | "warn" | "bad" | "info";

const TONES: Record<Tone, string> = {
  neutral: "bg-surface-muted text-ink",
  good: "bg-good-bg text-good-ink",
  warn: "bg-notice-bg text-notice-ink",
  bad: "bg-bad-bg text-bad-ink",
  info: "bg-info-bg text-info-ink",
};

export function Pill({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-lg border border-line/30 bg-surface p-4 shadow-sm ${className}`}>
      {children}
    </section>
  );
}

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold text-ink">{title}</h1>
        <p className="mt-1 text-sm text-ink-muted">{description}</p>
      </div>
      {action}
    </div>
  );
}

export const TABLE = "w-full text-left text-sm";
export const TH =
  "border-b border-line/30 px-3 py-2 text-xs font-semibold uppercase text-ink-muted";
export const TD = "border-b border-line/15 px-3 py-2 align-middle";

/** Formats integer minor units in the active locale. */
export function useMoney(): (minor: number) => string {
  const format = useFormatter();
  return (minor) => format.number(minor / 100, { style: "currency", currency: "EUR" });
}
