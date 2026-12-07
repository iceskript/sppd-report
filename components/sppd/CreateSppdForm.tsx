"use client";

import { useActionState, useRef, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  createSPPD,
  type CreateSppdActionState,
} from "@/app/actions/sppd";

type UserOption = {
  id: string;
  nama: string;
  email: string;
};

type KodeAnggaranOption = {
  id: string;
  kode: string;
  uraian: string;
};

type MatrixRow = {
  id: number;
  kodeAnggaranId: string;
  kegiatan: string;
  tujuan: string;
  jumlahOh: string;
  uh: string;
  representatif: string;
  transport: string;
  penginapan: string;
};

type CreateSppdFormProps = {
  users: UserOption[];
  kodeAnggaran: KodeAnggaranOption[];
};

const initialState: CreateSppdActionState = {
  status: "idle",
  message: "",
};

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function createEmptyRow(id: number): MatrixRow {
  return {
    id,
    kodeAnggaranId: "",
    kegiatan: "",
    tujuan: "",
    jumlahOh: "",
    uh: "",
    representatif: "",
    transport: "",
    penginapan: "",
  };
}

function getTotal(row: MatrixRow) {
  return (
    Number(row.uh || 0) +
    Number(row.representatif || 0) +
    Number(row.transport || 0) +
    Number(row.penginapan || 0)
  );
}

const inputClassName =
  "min-h-10 rounded border border-slate-300 bg-white px-2.5 text-sm text-slate-900 outline-none focus-visible:border-blue-800 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-800";

export default function CreateSppdForm({
  users,
  kodeAnggaran,
}: CreateSppdFormProps) {
  const [state, formAction, pending] = useActionState(
    createSPPD,
    initialState,
  );
  const [rows, setRows] = useState<MatrixRow[]>(() => [createEmptyRow(1)]);
  const nextRowId = useRef(2);
  const canSubmit = users.length > 0 && kodeAnggaran.length > 0;

  function updateRow<K extends keyof Omit<MatrixRow, "id">>(
    id: number,
    field: K,
    value: MatrixRow[K],
  ) {
    setRows((currentRows) =>
      currentRows.map((row) =>
        row.id === id ? { ...row, [field]: value } : row,
      ),
    );
  }

  function addRow() {
    const id = nextRowId.current;
    nextRowId.current += 1;
    setRows((currentRows) => [...currentRows, createEmptyRow(id)]);
  }

  function removeRow(id: number) {
    setRows((currentRows) => currentRows.filter((row) => row.id !== id));
  }

  return (
    <form
      action={formAction}
      aria-labelledby="create-sppd-form-title"
      className="space-y-6"
    >
      <input type="hidden" name="rows" value={JSON.stringify(rows)} />

      <section
        aria-labelledby="sppd-main-fields-title"
        className="rounded-md border border-slate-200 bg-white p-4 sm:p-5"
      >
        <h2
          id="sppd-main-fields-title"
          className="text-sm font-semibold text-slate-900"
        >
          Informasi Perjalanan
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
            No ST
            <input
              className={inputClassName}
              name="noSt"
              type="text"
              required
              maxLength={128}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
            Perihal
            <input
              className={inputClassName}
              name="perihal"
              type="text"
              required
              maxLength={500}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
            Tanggal Mulai
            <input
              className={inputClassName}
              name="tanggalMulai"
              type="date"
              required
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
            Tanggal Selesai
            <input
              className={inputClassName}
              name="tanggalSelesai"
              type="date"
              required
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
            Pelaksana (USER)
            <select
              className={inputClassName}
              name="pelaksanaId"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Pilih pelaksana
              </option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.nama} · {user.email}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section
        aria-labelledby="create-sppd-form-title"
        className="overflow-hidden rounded-md border border-slate-200 bg-white"
      >
        <header className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="create-sppd-form-title"
              className="text-sm font-semibold text-slate-900"
            >
              Matriks Rencana Anggaran
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Total rencana menjumlahkan UH, representatif, transport, dan
              penginapan.
            </p>
          </div>
          <button
            type="button"
            onClick={addRow}
            className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 sm:self-auto"
          >
            <Plus aria-hidden="true" className="size-4" />
            Tambah Baris
          </button>
        </header>

        <div
          className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-800"
          role="region"
          aria-label="Matriks rencana anggaran, geser horizontal untuk melihat semua kolom"
          tabIndex={0}
        >
          <table className="w-full min-w-[1320px] border-collapse text-left text-xs">
            <caption className="sr-only">
              Detail kegiatan, kode anggaran, volume, dan biaya rencana per
              baris
            </caption>
            <thead className="bg-slate-50 text-[0.6875rem] font-semibold text-slate-600">
              <tr className="border-b border-slate-200">
                <th scope="col" className="w-52 px-3 py-3">
                  Kode Anggaran
                </th>
                <th scope="col" className="w-48 px-3 py-3">
                  Kegiatan
                </th>
                <th scope="col" className="w-40 px-3 py-3">
                  Tujuan
                </th>
                <th scope="col" className="w-24 px-3 py-3 text-right">
                  Jumlah OH
                </th>
                <th scope="col" className="w-32 px-3 py-3 text-right">
                  UH (Rp)
                </th>
                <th scope="col" className="w-32 px-3 py-3 text-right">
                  Representatif (Rp)
                </th>
                <th scope="col" className="w-32 px-3 py-3 text-right">
                  Transport (Rp)
                </th>
                <th scope="col" className="w-32 px-3 py-3 text-right">
                  Penginapan (Rp)
                </th>
                <th scope="col" className="w-36 px-3 py-3 text-right">
                  Total Rencana
                </th>
                <th scope="col" className="w-16 px-3 py-3">
                  <span className="sr-only">Aksi</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row, index) => {
                const rowPrefix = `matrix-${row.id}`;

                return (
                  <tr key={row.id} className="align-top">
                    <td className="px-3 py-2.5">
                      <label className="sr-only" htmlFor={`${rowPrefix}-kode`}>
                        Kode anggaran baris {index + 1}
                      </label>
                      <select
                        id={`${rowPrefix}-kode`}
                        name={`matrix[${row.id}][kodeAnggaranId]`}
                        className={`${inputClassName} w-full`}
                        value={row.kodeAnggaranId}
                        onChange={(event) =>
                          updateRow(row.id, "kodeAnggaranId", event.target.value)
                        }
                        required
                      >
                        <option value="" disabled>
                          Pilih kode
                        </option>
                        {kodeAnggaran.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.kode} · {item.uraian}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-2.5">
                      <label className="sr-only" htmlFor={`${rowPrefix}-kegiatan`}>
                        Kegiatan baris {index + 1}
                      </label>
                      <input
                        id={`${rowPrefix}-kegiatan`}
                        name={`matrix[${row.id}][kegiatan]`}
                        className={`${inputClassName} w-full`}
                        type="text"
                        value={row.kegiatan}
                        onChange={(event) =>
                          updateRow(row.id, "kegiatan", event.target.value)
                        }
                        maxLength={500}
                        required
                      />
                    </td>
                    <td className="px-3 py-2.5">
                      <label className="sr-only" htmlFor={`${rowPrefix}-tujuan`}>
                        Tujuan baris {index + 1}
                      </label>
                      <input
                        id={`${rowPrefix}-tujuan`}
                        name={`matrix[${row.id}][tujuan]`}
                        className={`${inputClassName} w-full`}
                        type="text"
                        value={row.tujuan}
                        onChange={(event) =>
                          updateRow(row.id, "tujuan", event.target.value)
                        }
                        maxLength={500}
                        required
                      />
                    </td>
                    <td className="px-3 py-2.5">
                      <label className="sr-only" htmlFor={`${rowPrefix}-oh`}>
                        Jumlah OH baris {index + 1}
                      </label>
                      <input
                        id={`${rowPrefix}-oh`}
                        name={`matrix[${row.id}][jumlahOh]`}
                        className={`${inputClassName} w-full text-right tabular-nums`}
                        type="number"
                        inputMode="numeric"
                        min="1"
                        max="100000"
                        step="1"
                        value={row.jumlahOh}
                        onChange={(event) =>
                          updateRow(row.id, "jumlahOh", event.target.value)
                        }
                        required
                      />
                    </td>
                    {(
                      [
                        ["uh", "UH"],
                        ["representatif", "Representatif"],
                        ["transport", "Transport"],
                        ["penginapan", "Penginapan"],
                      ] as const
                    ).map(([field, label]) => (
                      <td key={field} className="px-3 py-2.5">
                        <label
                          className="sr-only"
                          htmlFor={`${rowPrefix}-${field}`}
                        >
                          {label} rupiah baris {index + 1}
                        </label>
                        <input
                          id={`${rowPrefix}-${field}`}
                          name={`matrix[${row.id}][${field}]`}
                          className={`${inputClassName} w-full text-right font-mono tabular-nums`}
                          type="number"
                          inputMode="numeric"
                          min="0"
                          max="1000000000000"
                          step="1"
                          value={row[field]}
                          onChange={(event) =>
                            updateRow(row.id, field, event.target.value)
                          }
                          required
                        />
                      </td>
                    ))}
                    <td className="whitespace-nowrap px-3 py-3 text-right font-mono font-semibold tabular-nums text-slate-900">
                      {rupiahFormatter.format(getTotal(row))}
                    </td>
                    <td className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => removeRow(row.id)}
                        disabled={rows.length === 1}
                        aria-label={`Hapus baris matriks ${index + 1}`}
                        className="grid size-9 place-items-center rounded border border-slate-300 text-slate-600 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Trash2 aria-hidden="true" className="size-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {users.length === 0 || kodeAnggaran.length === 0 ? (
        <p className="rounded border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {users.length === 0
            ? "Belum ada pengguna dengan role USER untuk dipilih."
            : "Belum ada kode anggaran. Tambahkan kode POK terlebih dahulu."}
        </p>
      ) : null}

      {state.status === "error" ? (
        <p role="status" aria-live="polite" className="text-sm text-rose-700">
          {state.message}
        </p>
      ) : null}

      <footer className="flex justify-end">
        <button
          type="submit"
          disabled={pending || !canSubmit}
          className="inline-flex min-h-11 items-center justify-center rounded bg-blue-900 px-5 text-sm font-semibold text-white hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Menyimpan SPPD..." : "Simpan SPPD"}
        </button>
      </footer>
    </form>
  );
}
