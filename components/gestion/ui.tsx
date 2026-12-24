"use client";

import { createContext, useContext } from "react";
import type { LucideIcon } from "lucide-react";

export type Tone = "success" | "warning" | "danger" | "neutral" | "info";

type DemoNotifyFn = (label?: string) => void;

const DemoNotifyContext = createContext<DemoNotifyFn>(() => {});

export const DemoNotifyProvider = DemoNotifyContext.Provider;

export function useDemoNotify() {
  return useContext(DemoNotifyContext);
}

const toneStyles: Record<Tone, string> = {
  success: "bg-status-success-bg text-status-success",
  warning: "bg-status-warning-bg text-status-warning",
  danger: "bg-status-danger-bg text-status-danger",
  neutral: "bg-status-neutral-bg text-status-neutral",
  info: "bg-status-info-bg text-status-info",
};

const dotStyles: Record<Tone, string> = {
  success: "bg-status-success-bar",
  warning: "bg-status-warning-bar",
  danger: "bg-status-danger-bar",
  neutral: "bg-status-neutral-bar",
  info: "bg-status-info-bar",
};

export function Pill({
  children,
  tone = "neutral",
  dot = true,
}: {
  children: React.ReactNode;
  tone?: Tone;
  dot?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-2xs font-semibold ${toneStyles[tone]}`}
    >
      {dot && <span className={`size-1.5 rounded-full ${dotStyles[tone]}`} />}
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-app-line bg-white ${className}`}>
      {children}
    </section>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-app-line-soft px-5 py-4">
      <div>
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Progress({
  value,
  tone = "success",
  height = "h-1.5",
}: {
  value: number;
  tone?: Tone;
  height?: string;
}) {
  const colors: Record<Tone, string> = {
    success: "bg-status-success-bar",
    warning: "bg-status-warning-bar",
    danger: "bg-status-danger-bar",
    neutral: "bg-status-neutral-bar",
    info: "bg-status-info-bar",
  };
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={`w-full overflow-hidden rounded-full bg-app-track ${height}`}>
      <div
        className={`h-full rounded-full ${colors[tone]}`}
        style={{ width: `${clamped}%` }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
}

export function Kpi({
  label,
  value,
  unit,
  hint,
  trend,
  tone = "neutral",
  icon: Icon,
}: {
  label: string;
  value: string;
  unit?: string;
  hint: string;
  trend?: string;
  tone?: Tone;
  icon: LucideIcon;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <p className="text-2xs font-semibold tracking-[0.08em] text-muted uppercase">{label}</p>
        <span className={`grid size-8 place-items-center rounded-lg ${toneStyles[tone]}`}>
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-3 flex items-end gap-1.5">
        <p className="font-display text-[2rem] leading-none font-medium tracking-tight text-ink">
          {value}
        </p>
        {unit && <span className="pb-0.5 text-xs font-medium text-muted">{unit}</span>}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-xs leading-snug text-muted">{hint}</p>
        {trend && (
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-2xs font-semibold ${
              tone === "danger"
                ? "bg-status-danger-bg text-status-danger"
                : "bg-status-success-bg text-status-success"
            }`}
          >
            {trend}
          </span>
        )}
      </div>
    </Card>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
      <div>
        <p className="text-2xs font-semibold tracking-[0.14em] text-app-accent uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-1.5 font-display text-[1.9rem] leading-tight font-medium tracking-tight text-ink">
          {title}
        </h1>
        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-muted">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function GhostButton({
  children,
  onClick,
  icon: Icon,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: LucideIcon;
}) {
  const notify = useDemoNotify();
  const label = typeof children === "string" ? children : undefined;

  return (
    <button
      type="button"
      onClick={onClick ?? (() => notify(label))}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-app-control bg-white px-3 py-2 text-xs font-semibold text-ink-soft transition-colors hover:border-app-control-strong hover:text-ink"
    >
      {Icon && <Icon className="size-3.5" />}
      {children}
    </button>
  );
}

export function PrimaryButton({
  children,
  onClick,
  icon: Icon,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: LucideIcon;
}) {
  const notify = useDemoNotify();
  const label = typeof children === "string" ? children : undefined;

  return (
    <button
      type="button"
      onClick={onClick ?? (() => notify(label))}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-forest px-3.5 py-2 text-xs font-semibold text-paper transition-colors hover:bg-moss"
    >
      {Icon && <Icon className="size-3.5" />}
      {children}
    </button>
  );
}
