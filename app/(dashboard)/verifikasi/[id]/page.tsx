import Link from "next/link";
import { connection } from "next/server";
import { notFound, redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/serverAuth";
import { formatRupiah, getSppdReview } from "@/lib/verifikasiData";
import VerificationActions from "@/components/verifikasi/VerificationActions";

const documentLabels: Record<string, string> = {
  SPPD_BERTTD: "SPPD bertanda tangan",
  BILL_HOTEL: "Bill hotel",
  TIKET: "Tiket",
  FOTO_KEGIATAN: "Foto GPS",
};

function documentHref(filePath: string) {
  if (filePath.startsWith("/") && !filePath.startsWith("//")) return filePath;

  try {
    const url = new URL(filePath);
    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.toString();
    }
  } catch {
    return null;
  }

  return null;
}

function formatUploadedAt(value: Date | null) {
  if (!value) return null;
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(value);
}

export default async function VerificationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN" && user.role !== "KEUANGAN") redirect("/");

  const { id } = await params;
  const sppd = await getSppdReview(id);
  if (!sppd) notFound();

  return (
    <section aria-labelledby="review-title" className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <Link
            href="/verifikasi"
            className="text-sm font-medium text-blue-700 hover:underline"
          >
            &larr; Kembali ke daftar verifikasi
          </Link>
          <h1
            id="review-title"
            className="text-2xl font-semibold text-slate-900"
          >
            Review SPPD {sppd.noSt}
          </h1>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
          Status: {sppd.latestVerification?.status ?? sppd.status}
        </span>
      </header>

      <section
        aria-labelledby="sppd-info-title"
        className="rounded-xl border border-slate-200 bg-white p-5"
      >
        <h2
          id="sppd-info-title"
          className="mb-4 text-lg font-semibold text-slate-900"
        >
          Informasi SPPD
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-slate-500">No ST</dt>
            <dd className="mt-1 font-medium text-slate-900">{sppd.noSt}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Pelaksana</dt>
            <dd className="mt-1 font-medium text-slate-900">
              {sppd.pelaksana}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm text-slate-500">Perihal</dt>
            <dd className="mt-1 font-medium text-slate-900">{sppd.perihal}</dd>
          </div>
          {sppd.latestVerification?.catatan ? (
            <div className="sm:col-span-2">
              <dt className="text-sm text-slate-500">Catatan verifikasi</dt>
              <dd className="mt-1 whitespace-pre-wrap font-medium text-slate-900">
                {sppd.latestVerification.catatan}
              </dd>
            </div>
          ) : null}
        </dl>
      </section>

      <section aria-labelledby="comparison-title" className="space-y-3">
        <h2
          id="comparison-title"
          className="text-lg font-semibold text-slate-900"
        >
          Perbandingan Rencana dan Realisasi
        </h2>
        <div
          role="region"
          aria-label="Perbandingan rencana dan realisasi"
          className="overflow-x-auto rounded-xl border border-slate-200 bg-white"
          tabIndex={0}
        >
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Perbandingan biaya rencana dengan biaya realisasi per kegiatan
            </caption>
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Kegiatan / Tujuan
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Kode Anggaran
                </th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">
                  Rencana
                </th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">
                  Realisasi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sppd.matrixRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-8 text-center text-slate-500"
                  >
                    Belum ada rincian matriks untuk SPPD ini.
                  </td>
                </tr>
              ) : (
                sppd.matrixRows.map((row) => {
                  const overBudget = row.totalRealisasi > row.totalRencana;
                  return (
                    <tr key={row.id} className="text-slate-700">
                      <th
                        scope="row"
                        className="px-5 py-4 font-medium text-slate-900"
                      >
                        <span className="block">{row.kegiatan}</span>
                        <span className="mt-1 block text-xs font-normal text-slate-500">
                          {row.tujuan}
                        </span>
                      </th>
                      <td className="px-5 py-4">{row.budgetCode}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        {formatRupiah(row.totalRencana)}
                      </td>
                      <td
                        className={`whitespace-nowrap px-5 py-4 text-right font-semibold ${
                          overBudget
                            ? "bg-red-50 text-red-600"
                            : "bg-emerald-50 text-emerald-600"
                        }`}
                      >
                        {formatRupiah(row.totalRealisasi)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section
        aria-labelledby="documents-title"
        className="rounded-xl border border-slate-200 bg-white p-5"
      >
        <h2
          id="documents-title"
          className="text-lg font-semibold text-slate-900"
        >
          Dokumen terunggah
        </h2>
        {sppd.documents.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">
            Belum ada dokumen tersimpan untuk SPPD ini.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100">
            {sppd.documents.map((document) => {
              const href = documentHref(document.filePath);
              const uploadedAt = formatUploadedAt(document.uploadedAt);
              return (
                <li
                  key={document.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-slate-900">
                      {documentLabels[document.jenis] ?? document.jenis}
                    </p>
                    <p className="text-sm text-slate-500">
                      {document.statusUpload}
                      {uploadedAt ? ` · ${uploadedAt}` : ""}
                    </p>
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      Buka dokumen
                    </a>
                  ) : (
                    <span className="text-sm text-slate-500">
                      Tautan dokumen tidak tersedia
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <VerificationActions sppdId={sppd.id} role={user.role} />
    </section>
  );
}
