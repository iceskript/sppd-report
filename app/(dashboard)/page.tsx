import { Eye } from "lucide-react";
import Link from "next/link";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import KpiCard from "@/components/dashboard/KpiCard";
import {
  dashboardTravelRecords,
  kpiMetrics,
  type TravelStatus,
} from "@/lib/mockData";
import { getAuthenticatedUser } from "@/lib/serverAuth";
import { redirect } from "next/navigation";

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const statusStyles: Record<TravelStatus, string> = {
  Disetujui: "border border-emerald-200 bg-emerald-50 text-emerald-700",
  "Menunggu Verifikasi":
    "border border-amber-200 bg-amber-50 text-amber-700",
  "Perlu Revisi": "border border-rose-200 bg-rose-50 text-rose-700",
  Draft: "border border-slate-200 bg-slate-100 text-slate-600",
};

export default async function DashboardPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");

  return (
    <section aria-labelledby="dashboard-title" className="space-y-5">
      <DashboardHeader role={user.role} />

      <section
        aria-label="Indikator kinerja utama"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {kpiMetrics.map((metric) => (
          <KpiCard key={metric.id} metric={metric} />
        ))}
      </section>

      <section
        aria-labelledby="travel-records-title"
        className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
      >
        <header className="flex flex-col gap-2 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2
              id="travel-records-title"
              className="text-sm font-semibold text-slate-900"
            >
              Daftar Perjalanan Dinas
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Data SPPD terbaru dan status pemrosesan.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Diperbarui{" "}
            <time
              dateTime="2026-12-07"
              className="font-mono tabular-nums text-slate-700"
            >
              07 Des 2026
            </time>
          </p>
        </header>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="travel-table-caption"
          className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary-blue"
        >
          <table className="w-full min-w-[960px] border-collapse text-left text-xs">
            <caption id="travel-table-caption" className="sr-only">
              Daftar perjalanan dinas beserta pegawai, tujuan, anggaran, dan
              status
            </caption>
            <thead className="bg-slate-50 text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-slate-600">
              <tr className="border-b border-slate-200">
                <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                  Nomor SPPD
                </th>
                <th scope="col" className="px-3 py-3 font-semibold">
                  Pegawai
                </th>
                <th scope="col" className="px-3 py-3 font-semibold">
                  Unit kerja
                </th>
                <th scope="col" className="px-3 py-3 font-semibold">
                  Tujuan
                </th>
                <th scope="col" className="px-3 py-3 font-semibold">
                  Periode
                </th>
                <th scope="col" className="px-3 py-3 text-right font-semibold">
                  Anggaran
                </th>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                  Status
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-right font-semibold sm:px-5"
                >
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dashboardTravelRecords.map((record) => (
                <tr
                  key={record.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <th
                    scope="row"
                    className="whitespace-nowrap px-4 py-3.5 font-medium sm:px-5"
                  >
                    <Link
                      href={`/sppd/${record.id}`}
                      aria-label={`Lihat detail SPPD ${record.reference}`}
                      className="font-mono text-[0.6875rem] text-blue-900 underline-offset-2 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
                    >
                      {record.reference}
                    </Link>
                  </th>
                  <td className="whitespace-nowrap px-3 py-3.5 font-medium text-slate-800">
                    {record.employee}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                    {record.unit}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                    {record.destination}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 font-mono tabular-nums text-slate-600">
                    <time dateTime={record.dateTime}>{record.travelPeriod}</time>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-right font-mono tabular-nums text-slate-800">
                    {currencyFormatter.format(record.budget)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 sm:px-5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusStyles[record.status]}`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right sm:px-5">
                    <Link
                      href={`/sppd/${record.id}`}
                      aria-label={`Lihat detail SPPD ${record.reference}`}
                      className="inline-grid size-9 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
                    >
                      <Eye aria-hidden="true" className="size-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <footer className="flex flex-col gap-1 border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p>
            Menampilkan{" "}
            <span className="font-mono font-medium text-slate-700">
              {dashboardTravelRecords.length}
            </span>{" "}
            dari{" "}
            <span className="font-mono font-medium text-slate-700">24</span>{" "}
            perjalanan
          </p>
          <p>Data simulasi · Tahun anggaran 2026</p>
        </footer>
      </section>
    </section>
  );
}
