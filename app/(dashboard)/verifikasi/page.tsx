import Link from "next/link";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/serverAuth";
import {
  formatRupiah,
  getVerificationList,
} from "@/lib/verifikasiData";

export default async function VerificationPage() {
  await connection();
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN" && user.role !== "KEUANGAN") redirect("/");

  const sppds = await getVerificationList();

  return (
    <section aria-labelledby="verification-title" className="space-y-6">
      <header className="space-y-1">
        <h1
          id="verification-title"
          className="text-2xl font-semibold text-slate-900"
        >
          Verifikasi SPPD
        </h1>
        <p className="text-sm text-slate-600">
          Tinjau rencana dan realisasi perjalanan dinas.
        </p>
      </header>

      <div
        role="region"
        aria-label="Daftar SPPD untuk verifikasi"
        className="overflow-x-auto rounded-xl border border-slate-200 bg-white"
        tabIndex={0}
      >
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <caption className="sr-only">
            SPPD dengan status pending atau sedang berjalan
          </caption>
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">
                No ST
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Pelaksana
              </th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">
                Total Rencana
              </th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">
                Total Realisasi
              </th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sppds.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-8 text-center text-slate-500"
                >
                  Tidak ada SPPD yang perlu ditinjau.
                </td>
              </tr>
            ) : (
              sppds.map((sppd) => (
                <tr key={sppd.id} className="text-slate-700">
                  <th
                    scope="row"
                    className="whitespace-nowrap px-5 py-4 font-medium text-slate-900"
                  >
                    {sppd.noSt}
                  </th>
                  <td className="px-5 py-4">{sppd.pelaksana}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-right">
                    {formatRupiah(sppd.totalRencana)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-right">
                    {formatRupiah(sppd.totalRealisasi)}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      className="inline-flex min-h-10 items-center justify-center rounded-lg bg-blue-700 px-4 font-medium text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      href={`/verifikasi/${sppd.id}`}
                    >
                      Review
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
