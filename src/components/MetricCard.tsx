import type { ReactNode } from "react";

export type MetricTone = "primary" | "accent" | "success" | "warning" | "danger";

export type MetricCardProps = {
  label: string;
  value: string;
  detail?: string;
  trend?: string;
  icon?: ReactNode;
  tone?: MetricTone;
};

const toneVars: Record<MetricTone, string> = {
  primary: "var(--primary)",
  accent: "var(--accent)",
  success: "var(--success)",
  warning: "var(--warning)",
  danger: "var(--danger)",
};

export function MetricCard({
  label,
  value,
  detail,
  trend,
  icon,
  tone = "primary",
}: MetricCardProps) {
  return (
    <article className="rounded-3xl border border-black/5 bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--muted-foreground)]">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            {value}
          </p>
        </div>
        {icon ? (
          <div
            className="flex size-11 items-center justify-center rounded-2xl text-sm font-semibold text-white"
            style={{ backgroundColor: toneVars[tone] }}
          >
            {icon}
          </div>
        ) : null}
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 text-sm">
        {detail ? <span className="text-[var(--muted-foreground)]">{detail}</span> : <span />}
        {trend ? (
          <span className="rounded-full bg-[var(--surface-strong)] px-3 py-1 font-medium text-[var(--foreground)]">
            {trend}
          </span>
        ) : null}
      </div>
    </article>
  );
}
