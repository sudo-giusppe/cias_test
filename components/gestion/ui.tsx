import type { LucideIcon } from "lucide-react";

export type Tone = "success" | "warning" | "danger" | "neutral" | "info";

const toneStyles: Record<Tone, string> = {
  success: "bg-[#e4efdf] text-[#2d5f34]",
  warning: "bg-[#f9ecd4] text-[#7f5418]",
  danger: "bg-[#f8e4df] text-[#9a3426]",
  neutral: "bg-[#edeee6] text-[#4b5a51]",
  info: "bg-[#e0edf2] text-[#1f6a85]",
};

const dotStyles: Record<Tone, string> = {
  success: "bg-[#4a8b52]",
  warning: "bg-[#c18a2f]",
  danger: "bg-[#c24a38]",
  neutral: "bg-[#7d8a82]",
  info: "bg-[#2e8fb0]",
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
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.6rem] font-semibold ${toneStyles[tone]}`}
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
    <section className={`rounded-2xl border border-[#e4e4d8] bg-white ${className}`}>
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
    <div className="flex items-start justify-between gap-4 border-b border-[#edece2] px-5 py-4">
      <div>
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-[0.68rem] text-muted">{subtitle}</p>}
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
    success: "bg-[#4a8b52]",
    warning: "bg-[#c18a2f]",
    danger: "bg-[#c24a38]",
    neutral: "bg-[#7d8a82]",
    info: "bg-[#2e8fb0]",
  };
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={`w-full overflow-hidden rounded-full bg-[#eff0e6] ${height}`}>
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
        <p className="text-[0.63rem] font-semibold tracking-[0.1em] text-muted uppercase">{label}</p>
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
        <p className="text-[0.65rem] leading-snug text-muted">{hint}</p>
        {trend && (
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[0.58rem] font-semibold ${
              tone === "danger" ? "bg-[#f8e4df] text-[#9a3426]" : "bg-[#e4efdf] text-[#2d5f34]"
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
        <p className="text-[0.6rem] font-semibold tracking-[0.16em] text-[#58724e] uppercase">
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
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[#e0e2d6] bg-white px-3 py-2 text-xs font-semibold text-ink-soft transition-colors hover:border-[#bcc5b4] hover:text-ink"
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
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3.5 py-2 text-xs font-semibold text-paper transition-colors hover:bg-moss"
    >
      {Icon && <Icon className="size-3.5" />}
      {children}
    </button>
  );
}
