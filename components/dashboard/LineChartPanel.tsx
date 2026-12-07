"use client";

import {
  Area,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { budgetTrendData } from "@/lib/mockData";
import ChartCard from "./ChartCard";
import ChartDataTable from "./ChartDataTable";
import DarkTooltip from "./DarkTooltip";

export default function LineChartPanel() {
  return (
    <ChartCard
      eyebrow="Users"
      periodLabel="7 hari terakhir"
      title="Realisasi Anggaran"
      titleId="budget-trend-title"
      className="xl:col-span-2"
    >
      <ul
        aria-label="Legenda tren anggaran"
        className="mb-3 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-text-muted"
      >
        <li className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-primary-blue"
          />
          MindBrew / Rencana
        </li>
        <li className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-secondary-orange"
          />
          BrainBoosters / Realisasi
        </li>
      </ul>

      <figure aria-labelledby="budget-trend-description">
        <figcaption id="budget-trend-description" className="sr-only">
          Perbandingan anggaran rencana dan realisasi selama tujuh hari, dalam
          juta rupiah.
        </figcaption>
        <div className="h-[230px] w-full sm:h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={budgetTrendData}
              accessibilityLayer
              margin={{ top: 8, right: 6, left: -18, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="planned-budget-gradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--color-primary-blue)"
                    stopOpacity={0.15}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-primary-blue)"
                    stopOpacity={0}
                  />
                </linearGradient>
                <linearGradient
                  id="realized-budget-gradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--color-secondary-orange)"
                    stopOpacity={0.13}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-secondary-orange)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                vertical
                horizontal={false}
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
                cursor={{ stroke: "var(--color-border)", strokeDasharray: "4 4" }}
              />
              <Area
                type="monotone"
                dataKey="planned"
                name="MindBrew / Rencana"
                stroke="none"
                fill="url(#planned-budget-gradient)"
                tooltipType="none"
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="realized"
                name="BrainBoosters / Realisasi"
                stroke="none"
                fill="url(#realized-budget-gradient)"
                tooltipType="none"
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="planned"
                name="MindBrew / Rencana"
                stroke="var(--color-primary-blue)"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
                isAnimationActive="auto"
              />
              <Line
                type="monotone"
                dataKey="realized"
                name="BrainBoosters / Realisasi"
                stroke="var(--color-secondary-orange)"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
                isAnimationActive="auto"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </figure>

      <ChartDataTable
        caption="Rencana dan realisasi anggaran per hari"
        data={budgetTrendData}
        firstSeriesLabel="MindBrew / Rencana (juta rupiah)"
        secondSeriesLabel="BrainBoosters / Realisasi (juta rupiah)"
      />
    </ChartCard>
  );
}
