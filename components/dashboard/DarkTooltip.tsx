import type { TooltipContentProps } from "recharts";

type DarkTooltipProps = {
  active?: boolean;
  label?: TooltipContentProps<number, string>["label"];
  payload?: TooltipContentProps<number, string>["payload"];
};

const numberFormatter = new Intl.NumberFormat("id-ID");

export default function DarkTooltip({
  active,
  label,
  payload,
}: DarkTooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <article className="min-w-36 rounded-xl bg-sidebar px-3.5 py-3 text-white shadow-xl">
      <p className="mb-2 text-[11px] font-medium text-white/60">{label}</p>
      <ul className="space-y-1.5">
        {payload.map((item, index) => (
          <li
            key={`${String(item.dataKey)}-${index}`}
            className="flex items-center justify-between gap-4 text-xs"
          >
            <span className="text-white/75">{item.name}</span>
            <span className="font-semibold">
              {typeof item.value === "number"
                ? `Rp ${numberFormatter.format(item.value)} juta`
                : item.value}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
