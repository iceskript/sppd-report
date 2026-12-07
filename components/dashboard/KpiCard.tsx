import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Clock3,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { KpiMetric } from "@/lib/mockData";
import Sparkline from "./Sparkline";

type KpiCardProps = {
  metric: KpiMetric;
};

const trendStyles = {
  positive: {
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    icon: ArrowUpRight,
    label: "Meningkat",
  },
  negative: {
    className: "border-rose-200 bg-rose-50 text-rose-700",
    icon: ArrowDownRight,
    label: "Menurun",
  },
};

const metricIcons: Record<KpiMetric["icon"], LucideIcon> = {
  wallet: Wallet,
  briefcase: BriefcaseBusiness,
  chart: ChartNoAxesCombined,
  clock: Clock3,
};

export default function KpiCard({ metric }: KpiCardProps) {
  const trend = trendStyles[metric.trend];
  const TrendIcon = trend.icon;
  const MetricIcon = metricIcons[metric.icon];

  return (
    <article
      aria-labelledby={`${metric.id}-title`}
      className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2
            id={`${metric.id}-title`}
            className="text-sm font-semibold text-slate-700"
          >
            {metric.title}
          </h2>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-md border border-slate-200 bg-slate-50 text-slate-600">
          <MetricIcon aria-hidden="true" className="size-[18px]" />
        </span>
      </header>

      <p className="mt-4 font-mono text-2xl font-bold leading-none tracking-tight text-slate-950">
        {metric.value}
      </p>

      <footer className="mt-4 flex min-w-0 items-end justify-between gap-2">
        <div className="min-w-0">
          <span
            className={`inline-flex items-center gap-0.5 rounded-md border px-1.5 py-0.5 text-[0.6875rem] font-semibold ${trend.className}`}
          >
            <TrendIcon aria-hidden="true" className="size-3.5" />
            {metric.change}
            <span className="sr-only">{trend.label}</span>
          </span>
          <p className="mt-1 text-[0.6875rem] text-slate-500">
            dibanding minggu lalu
          </p>
        </div>
        <Sparkline
          data={metric.sparkline}
          color={
            metric.trend === "positive"
              ? "var(--color-success-green)"
              : "var(--color-danger-red)"
          }
          description={`Tren ${metric.title.toLowerCase()} selama tujuh hari`}
        />
      </footer>
    </article>
  );
}
