import type { BudgetTrendPoint } from "@/lib/mockData";

type ChartDataTableProps = {
  caption: string;
  data: BudgetTrendPoint[];
  firstSeriesLabel: string;
  secondSeriesLabel: string;
};

const numberFormatter = new Intl.NumberFormat("id-ID");

export default function ChartDataTable({
  caption,
  data,
  firstSeriesLabel,
  secondSeriesLabel,
}: ChartDataTableProps) {
  return (
    <details className="mt-2 border-t border-border pt-3">
      <summary className="w-fit cursor-pointer rounded-md text-xs font-medium text-text-muted transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue">
        Lihat data dalam tabel
      </summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[380px] border-collapse text-left text-xs">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-border text-text-muted">
              <th scope="col" className="py-2 pr-4 font-medium">
                Periode
              </th>
              <th scope="col" className="py-2 pr-4 font-medium">
                {firstSeriesLabel}
              </th>
              <th scope="col" className="py-2 font-medium">
                {secondSeriesLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map(({ period, planned, realized }) => (
              <tr key={period} className="border-b border-border last:border-0">
                <th scope="row" className="py-2 pr-4 font-medium text-text-primary">
                  {period}
                </th>
                <td className="py-2 pr-4 text-text-muted">
                  Rp {numberFormatter.format(planned)} juta
                </td>
                <td className="py-2 text-text-muted">
                  Rp {numberFormatter.format(realized)} juta
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
