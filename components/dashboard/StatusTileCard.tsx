import { journeyStatuses } from "@/lib/mockData";
import ChartCard from "./ChartCard";

const statusTones = {
  green: "bg-success-green/10 text-success-green",
  orange: "bg-secondary-orange/10 text-secondary-orange",
  blue: "bg-primary-blue/10 text-primary-blue",
  muted: "bg-page-bg text-text-muted",
};

const statusSizes = {
  wide: "col-span-2 min-h-[92px]",
  standard: "col-span-1 min-h-[112px]",
};

const totalJourneys = journeyStatuses.reduce(
  (total, status) => total + status.count,
  0,
);

export default function StatusTileCard() {
  return (
    <ChartCard
      eyebrow="Users by source"
      title="Status Perjalanan"
      titleId="journey-status-title"
    >
      <div className="mb-5 flex items-end justify-between gap-3">
        <p className="text-sm text-text-muted">Total perjalanan</p>
        <p className="text-3xl font-semibold leading-none tracking-[-0.04em] text-text-primary">
          {totalJourneys}
        </p>
      </div>
      <ul
        aria-label="Jumlah perjalanan menurut status"
        className="grid grid-cols-2 gap-3"
      >
        {journeyStatuses.map((status) => (
          <li
            key={status.label}
            className={`flex flex-col justify-between rounded-xl p-4 ${statusSizes[status.size]} ${statusTones[status.tone]}`}
          >
            <span className="text-xs font-medium">{status.label}</span>
            <span className="mt-3 text-[26px] font-semibold leading-none tracking-[-0.04em]">
              {status.count}
            </span>
          </li>
        ))}
      </ul>
    </ChartCard>
  );
}
