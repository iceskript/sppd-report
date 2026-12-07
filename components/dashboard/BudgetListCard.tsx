import {
  BriefcaseBusiness,
  Building2,
  MapPinned,
  Plane,
  type LucideIcon,
} from "lucide-react";
import { activityBudgets } from "@/lib/mockData";
import ChartCard from "./ChartCard";

const activityIcons: Record<(typeof activityBudgets)[number]["icon"], LucideIcon> = {
  plane: Plane,
  building: Building2,
  briefcase: BriefcaseBusiness,
  map: MapPinned,
};

const activityTones = {
  blue: {
    background: "bg-primary-blue/5",
    icon: "bg-primary-blue/10 text-primary-blue",
    progress: "var(--color-primary-blue)",
  },
  orange: {
    background: "bg-secondary-orange/5",
    icon: "bg-secondary-orange/10 text-secondary-orange",
    progress: "var(--color-secondary-orange)",
  },
  green: {
    background: "bg-success-green/5",
    icon: "bg-success-green/10 text-success-green",
    progress: "var(--color-success-green)",
  },
  red: {
    background: "bg-danger-red/5",
    icon: "bg-danger-red/10 text-danger-red",
    progress: "var(--color-danger-red)",
  },
};

export default function BudgetListCard() {
  return (
    <ChartCard
      eyebrow="Sessions by country"
      title="Anggaran per Kegiatan"
      titleId="activity-budget-title"
    >
      <ul aria-label="Rincian anggaran per kegiatan" className="space-y-3">
        {activityBudgets.map((activity) => {
          const Icon = activityIcons[activity.icon];
          const tone = activityTones[activity.tone];

          return (
            <li
              key={activity.id}
              className={`rounded-xl p-3.5 ${tone.background}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-lg ${tone.icon}`}
                >
                  <Icon aria-hidden="true" className="size-[17px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-medium leading-5 text-text-primary">
                      {activity.name}
                    </p>
                    <span className="shrink-0 text-xs font-semibold text-text-primary">
                      {activity.percentage}%
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-text-muted">
                    {activity.amount}
                  </p>
                  <progress
                    aria-label={`${activity.name}: ${activity.percentage}%`}
                    value={activity.percentage}
                    max={100}
                    className="mt-2 block h-1.5 w-full overflow-hidden rounded-full"
                    style={{ accentColor: tone.progress }}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </ChartCard>
  );
}
