"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Pencil, X } from "lucide-react";
import CenteredDialog, {
  type CenteredDialogHandle,
} from "@/components/ui/CenteredDialog";
import {
  createTujuan,
  deleteTujuan,
  updateTujuan,
  type TujuanActionState,
} from "@/app/actions/tujuan";

export type TujuanRow = {
  id: string;
  namaKota: string;
  provinsi: string;
  standarUH: string;
  standarPenginapan: string;
  standarUHLabel: string;
  standarPenginapanLabel: string;
};

const initialState: TujuanActionState = {
  status: "idle",
  message: "",
};

function TujuanDialog({
  tujuan,
  onClose,
}: {
  tujuan: TujuanRow | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<CenteredDialogHandle>(null);
  const action = tujuan ? updateTujuan : createTujuan;
  const [state, formAction, pending] = useActionState(action, initialState);
  const errors = state.fieldErrors ?? {};

  useEffect(() => {
    if (state.status === "success") dialogRef.current?.requestClose();
  }, [state.status]);

  useEffect(() => {
    if (state.status !== "error") return;
    const firstInvalidField = Object.entries(state.fieldErrors ?? {}).find(
      ([, message]) => Boolean(message),
    )?.[0];
    if (firstInvalidField) {
      const fieldIds: Record<string, string> = {
        namaKota: "tujuan-nama-kota",
        provinsi: "tujuan-provinsi",
        standarUH: "tujuan-standar-uh",
        standarPenginapan: "tujuan-standar-penginapan",
      };
      document.getElementById(fieldIds[firstInvalidField])?.focus();
    }
  }, [state.status, state.fieldErrors]);

  return (
    <CenteredDialog
      ref={dialogRef}
      titleId="tujuan-form-title"
      descriptionId="tujuan-form-description"
      maxWidth="max-w-xl"
      onClose={onClose}
    >
      <>
      <header className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
        <div>
          <h1
            id="tujuan-form-title"
            className="font-display text-lg font-semibold text-slate-950"
          >
            {tujuan ? "Edit Tujuan" : "Tambah Tujuan"}
          </h1>
          <p
            id="tujuan-form-description"
            className="mt-1 text-sm text-slate-600"
          >
            {tujuan
              ? "Perbarui kota, provinsi, dan standar biaya."
              : "Masukkan data tujuan dan standar biaya."}
          </p>
        </div>
        <button
          type="button"
          aria-label="Tutup form tujuan"
          onClick={() => dialogRef.current?.requestClose()}
          className="grid size-9 shrink-0 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </header>

      <form
        action={formAction}
        aria-labelledby="tujuan-form-title"
        className="space-y-4 px-5 py-5 sm:px-6"
      >
        {tujuan ? <input type="hidden" name="id" value={tujuan.id} /> : null}

        <label htmlFor="tujuan-nama-kota" className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-800">
            Nama Kota <span aria-hidden="true">*</span>
          </span>
          <input
            id="tujuan-nama-kota"
            name="namaKota"
            type="text"
            autoComplete="address-level2"
            required
            maxLength={120}
            autoFocus
            defaultValue={tujuan?.namaKota ?? ""}
            aria-invalid={Boolean(errors.namaKota)}
            aria-describedby={
              errors.namaKota ? "tujuan-nama-kota-error" : undefined
            }
            className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
          />
          {errors.namaKota ? (
            <span
              id="tujuan-nama-kota-error"
              className="mt-1 block text-xs text-rose-700"
            >
              {errors.namaKota}
            </span>
          ) : null}
        </label>

        <label htmlFor="tujuan-provinsi" className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-800">
            Provinsi <span aria-hidden="true">*</span>
          </span>
          <input
            id="tujuan-provinsi"
            name="provinsi"
            type="text"
            autoComplete="address-level1"
            required
            maxLength={120}
            defaultValue={tujuan?.provinsi ?? ""}
            aria-invalid={Boolean(errors.provinsi)}
            aria-describedby={
              errors.provinsi ? "tujuan-provinsi-error" : undefined
            }
            className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
          />
          {errors.provinsi ? (
            <span
              id="tujuan-provinsi-error"
              className="mt-1 block text-xs text-rose-700"
            >
              {errors.provinsi}
            </span>
          ) : null}
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label htmlFor="tujuan-standar-uh" className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-800">
              Standar UH (Rp) <span aria-hidden="true">*</span>
            </span>
            <input
              id="tujuan-standar-uh"
              name="standarUH"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              required
              defaultValue={tujuan?.standarUH ?? ""}
              aria-invalid={Boolean(errors.standarUH)}
              aria-describedby={
                errors.standarUH ? "tujuan-standar-uh-error" : undefined
              }
              className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 font-mono text-base tabular-nums text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
            />
            {errors.standarUH ? (
              <span
                id="tujuan-standar-uh-error"
                className="mt-1 block text-xs text-rose-700"
              >
                {errors.standarUH}
              </span>
            ) : null}
          </label>

          <label htmlFor="tujuan-standar-penginapan" className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-800">
              Standar Penginapan (Rp) <span aria-hidden="true">*</span>
            </span>
            <input
              id="tujuan-standar-penginapan"
              name="standarPenginapan"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              required
              defaultValue={tujuan?.standarPenginapan ?? ""}
              aria-invalid={Boolean(errors.standarPenginapan)}
              aria-describedby={
                errors.standarPenginapan
                  ? "tujuan-standar-penginapan-error"
                  : undefined
              }
              className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 font-mono text-base tabular-nums text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
            />
            {errors.standarPenginapan ? (
              <span
                id="tujuan-standar-penginapan-error"
                className="mt-1 block text-xs text-rose-700"
              >
                {errors.standarPenginapan}
              </span>
            ) : null}
          </label>
        </div>

        {state.status === "error" ? (
          <p aria-live="polite" className="text-sm text-rose-700">
            {state.message}
          </p>
        ) : null}

        <footer className="flex flex-col-reverse gap-2 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => dialogRef.current?.requestClose()}
            className="min-h-10 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={pending}
            className="min-h-10 rounded-md bg-primary-blue px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue disabled:cursor-wait disabled:opacity-60"
          >
            {pending ? "Menyimpan..." : "Simpan Tujuan"}
          </button>
        </footer>
      </form>
      </>
    </CenteredDialog>
  );
}

function DeleteTujuanForm({ tujuan }: { tujuan: TujuanRow }) {
  const [state, formAction, pending] = useActionState(
    deleteTujuan,
    initialState,
  );

  return (
    <form action={formAction} className="inline-flex flex-col items-end gap-1">
      <input type="hidden" name="id" value={tujuan.id} />
      <button
        type="submit"
        disabled={pending}
        aria-label={`Hapus tujuan ${tujuan.namaKota}`}
        className="min-h-9 rounded-md border border-rose-200 px-3 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Menghapus..." : "Hapus"}
      </button>
      {state.status === "error" ? (
        <span role="alert" className="max-w-56 text-right text-xs text-rose-700">
          {state.message}
        </span>
      ) : null}
    </form>
  );
}

export default function TujuanManager({
  tujuan,
}: {
  tujuan: TujuanRow[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTujuan, setSelectedTujuan] = useState<TujuanRow | null>(null);

  function openCreateDialog() {
    setSelectedTujuan(null);
    setIsOpen(true);
  }

  function openEditDialog(item: TujuanRow) {
    setSelectedTujuan(item);
    setIsOpen(true);
  }

  return (
    <>
      <section
        aria-labelledby="tujuan-list-title"
        className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
      >
        <header className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2
              id="tujuan-list-title"
              className="text-sm font-semibold text-slate-900"
            >
              Daftar Standar Biaya
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {tujuan.length} tujuan terdaftar
            </p>
          </div>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={openCreateDialog}
            className="inline-flex min-h-10 items-center justify-center rounded-md bg-primary-blue px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
          >
            Tambah Standar Biaya
          </button>
        </header>

        <div
          role="region"
          aria-labelledby="tujuan-table-caption"
          tabIndex={0}
          className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary-blue"
        >
          <table className="w-full min-w-[820px] border-collapse border border-slate-200 text-left text-sm">
            <caption id="tujuan-table-caption" className="sr-only">
              Nama kota, provinsi, standar uang harian, standar penginapan, dan tindakan
            </caption>
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr className="border-b border-slate-200">
                <th scope="col" className="px-4 py-3 sm:px-5">
                  Nama Kota
                </th>
                <th scope="col" className="px-4 py-3">
                  Provinsi
                </th>
                <th scope="col" className="px-4 py-3 text-right">
                  Standar UH
                </th>
                <th scope="col" className="px-4 py-3 text-right">
                  Standar Penginapan
                </th>
                <th scope="col" className="px-4 py-3 text-right sm:px-5">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tujuan.length ? (
                tujuan.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-slate-50"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3.5 font-medium text-slate-900 sm:px-5"
                    >
                      {item.namaKota}
                    </th>
                    <td className="px-4 py-3.5 text-slate-700">
                      {item.provinsi}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono tabular-nums text-slate-800">
                      {item.standarUHLabel}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono tabular-nums text-slate-800">
                      {item.standarPenginapanLabel}
                    </td>
                    <td className="px-4 py-2.5 text-right sm:px-5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          aria-label={`Edit tujuan ${item.namaKota}`}
                          onClick={() => openEditDialog(item)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-300 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
                        >
                          <Pencil aria-hidden="true" className="size-3.5" />
                          Edit
                        </button>
                        <DeleteTujuanForm tujuan={item} />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    Belum ada data tujuan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {isOpen ? (
        <TujuanDialog
          key={selectedTujuan?.id ?? "new"}
          tujuan={selectedTujuan}
          onClose={() => setIsOpen(false)}
        />
      ) : null}
    </>
  );
}
