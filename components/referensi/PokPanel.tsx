import AddPokDialog from "@/components/master-pok/AddPokDialog";
import DeleteKodeButton from "@/components/master-pok/DeleteKodeButton";

export type KodeAnggaranRow = {
  id: string;
  kode: string;
  uraian: string;
  paguLabel: string;
};

export default function PokPanel({
  kodeAnggaran,
}: {
  kodeAnggaran: KodeAnggaranRow[];
}) {
  return (
    <section
      aria-labelledby="kode-anggaran-title"
      className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
    >
      <header className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <h2
            id="kode-anggaran-title"
            className="text-sm font-semibold text-slate-900"
          >
            Data Anggaran (POK)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {kodeAnggaran.length} kode terdaftar
          </p>
        </div>
        <AddPokDialog />
      </header>

      <div
        role="region"
        aria-labelledby="kode-anggaran-caption"
        tabIndex={0}
        className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary-blue"
      >
        <table className="w-full min-w-[720px] border-collapse border border-slate-200 text-left text-sm">
          <caption id="kode-anggaran-caption" className="sr-only">
            Kode POK, uraian kegiatan, batas anggaran, dan tindakan
          </caption>
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
            <tr className="border-b border-slate-200">
              <th scope="col" className="px-4 py-3 sm:px-5">
                Kode POK
              </th>
              <th scope="col" className="px-4 py-3">
                Uraian
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Batas Anggaran
              </th>
              <th scope="col" className="px-4 py-3 text-right sm:px-5">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {kodeAnggaran.length ? (
              kodeAnggaran.map((item) => (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <th
                    scope="row"
                    className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-slate-900 sm:px-5"
                  >
                    {item.kode}
                  </th>
                  <td className="px-4 py-3.5 text-slate-700">{item.uraian}</td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono tabular-nums text-slate-800">
                    {item.paguLabel}
                  </td>
                  <td className="px-4 py-2.5 text-right sm:px-5">
                    <DeleteKodeButton id={item.id} kode={item.kode} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="px-5 py-12 text-center text-sm text-slate-500"
                >
                  Belum ada kode anggaran.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
