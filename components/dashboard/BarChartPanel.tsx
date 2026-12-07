"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { monthlyRealizationData } from "@/lib/mockData";
import ChartCard from "./ChartCard";
import ChartDataTable from "./ChartDataTable";
import DarkTooltip from "./DarkTooltip";

export default function BarChartPanel() {
  return (
    <ChartCard
      eyebrow="Sessions"
      periodLabel="Jan – Jul"
      title="Realisasi per Bulan"
      titleId="monthly-realization-title"
      className="xl:col-span-2"
    >
      <ul
        aria-label="Legenda realisasi bulanan"
        className="mb-3 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-text-muted"
      >
        <li className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-primary-blue"
          />
          Rencana
        </li>
        <li className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-secondary-orange"
          />
          Realisasi
        </li>
      </ul>

      <figure aria-labelledby="monthly-realization-description">
        <figcaption id="monthly-realization-description" className="sr-only">
          Anggaran yang direncanakan dan direalisasikan dari Januari sampai Juli,
          dalam juta rupiah.
        </figcaption>
        <div className="h-[230px] w-full sm:h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyRealizationData}
              accessibilityLayer
              barGap={5}
              margin={{ top: 8, right: 6, left: -18, bottom: 0 }}
            >
              <CartesianGrid
                vertical={false}
                stroke="var(--color-border)"
                strokeDasharray="4 5"
              />
              <XAxis
                dataKey="period"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--color-text-muted)", fontSize: 11 }}
                tickMargin={12}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--color-text-muted)", fontSize: 10 }}
                tickFormatter={(value: number) => `${value}`}
                tickCount={4}
                width={40}
              />
              <Tooltip
                content={<DarkTooltip />}
                cursor={{ fill: "var(--color-page-bg)" }}
              />
              <Bar
                dataKey="planned"
                name="Rencana"
                fill="var(--color-primary-blue)"
                radius={[5, 5, 0, 0]}
                maxBarSize={20}
                isAnimationActive="auto"
              />
              <Bar
                dataKey="realized"
                name="Realisasi"
                fill="var(--color-secondary-orange)"
                radius={[5, 5, 0, 0]}
                maxBarSize={20}
                isAnimationActive="auto"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </figure>

      <ChartDataTable
        caption="Rencana dan realisasi anggaran per bulan"
        data={monthlyRealizationData}
        firstSeriesLabel="Rencana (juta rupiah)"
        secondSeriesLabel="Realisasi (juta rupiah)"
      />
    </ChartCard>
  );
}
