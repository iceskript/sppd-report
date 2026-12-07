"use client";

import { useId } from "react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
} from "recharts";

type SparklineProps = {
  color: string;
  data: { value: number }[];
  description: string;
};

export default function Sparkline({
  color,
  data,
  description,
}: SparklineProps) {
  const captionId = useId();

  return (
    <figure
      aria-labelledby={captionId}
      className="h-10 w-[88px] shrink-0"
    >
      <figcaption id={captionId} className="sr-only">
        {description}
      </figcaption>
      <div aria-hidden="true" className="h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} accessibilityLayer={false}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={false}
              activeDot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}
