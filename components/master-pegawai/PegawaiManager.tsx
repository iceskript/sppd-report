"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Pencil, X } from "lucide-react";
import CenteredDialog, {
  type CenteredDialogHandle,
} from "@/components/ui/CenteredDialog";
import {
  createPegawai,
  deletePegawai,
  updatePegawai,
  type PegawaiActionState,
} from "@/app/actions/pegawai";

type Role = "ADMIN" | "USER" | "KEUANGAN";

export type PegawaiRow = {
  id: string;
  nama: string;
  nip: string | null;
  jabatan: string | null;
  email: string;
  role: Role;
};

const initialState: PegawaiActionState = {
  status: "idle",
  message: "",
};

const roleStyles: Record<Role, string> = {
  ADMIN: "border-blue-200 bg-blue-50 text-blue-700",
  USER: "border-slate-200 bg-slate-100 text-slate-700",
  KEUANGAN: "border-amber-200 bg-amber-50 text-amber-800",
};

function PegawaiDialog({
  pegawai,
  onClose,
}: {
  pegawai: PegawaiRow | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<CenteredDialogHandle>(null);
  const action = pegawai ? updatePegawai : createPegawai;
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
      document.getElementById(`pegawai-${firstInvalidField}`)?.focus();
    }
  }, [state.status, state.fieldErrors]);

  return (
    <CenteredDialog
      ref={dialogRef}
      titleId="pegawai-form-title"
      descriptionId="pegawai-form-description"
      maxWidth="max-w-xl"
      onClose={onClose}
    >
      <>
      <header className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
        <div>
          <h1
            id="pegawai-form-title"
            className="font-display text-lg font-semibold text-slate-950"
          >
            {pegawai ? "Edit Pegawai" : "Tambah Pegawai"}
          </h1>
          <p
            id="pegawai-form-description"
            className="mt-1 text-sm text-slate-600"
          >
            {pegawai
              ? "Perbarui data pegawai dan hak aksesnya."
              : "Masukkan data pegawai baru."}
          </p>
        </div>
        <button
          type="button"
          aria-label="Tutup form pegawai"
          onClick={() => dialogRef.current?.requestClose()}
          className="grid size-9 shrink-0 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </header>

      <form
        action={formAction}
        aria-labelledby="pegawai-form-title"
        className="space-y-4 px-5 py-5 sm:px-6"
      >
        {pegawai ? <input type="hidden" name="id" value={pegawai.id} /> : null}

        <label htmlFor="pegawai-nama" className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-800">
            Nama <span aria-hidden="true">*</span>
          </span>
          <input
            id="pegawai-nama"
            name="nama"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            autoFocus
            defaultValue={pegawai?.nama ?? ""}
            aria-invalid={Boolean(errors.nama)}
            aria-describedby={errors.nama ? "pegawai-nama-error" : undefined}
            className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors placeholder:text-slate-400 hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
          />
          {errors.nama ? (
            <span id="pegawai-nama-error" className="mt-1 block text-xs text-rose-700">
              {errors.nama}
            </span>
          ) : null}
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label htmlFor="pegawai-nip" className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-800">
              NIP <span aria-hidden="true">*</span>
            </span>
            <input
              id="pegawai-nip"
              name="nip"
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              maxLength={32}
              defaultValue={pegawai?.nip ?? ""}
              aria-invalid={Boolean(errors.nip)}
              aria-describedby={errors.nip ? "pegawai-nip-error" : undefined}
              className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
            />
            {errors.nip ? (
              <span id="pegawai-nip-error" className="mt-1 block text-xs text-rose-700">
                {errors.nip}
              </span>
            ) : null}
          </label>

          <label htmlFor="pegawai-jabatan" className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-800">
              Jabatan <span aria-hidden="true">*</span>
            </span>
            <input
              id="pegawai-jabatan"
              name="jabatan"
              type="text"
              autoComplete="organization-title"
              required
              maxLength={120}
              defaultValue={pegawai?.jabatan ?? ""}
              aria-invalid={Boolean(errors.jabatan)}
              aria-describedby={
                errors.jabatan ? "pegawai-jabatan-error" : undefined
              }
              className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
            />
            {errors.jabatan ? (
              <span
                id="pegawai-jabatan-error"
                className="mt-1 block text-xs text-rose-700"
              >
                {errors.jabatan}
              </span>
            ) : null}
          </label>
        </div>

        <label htmlFor="pegawai-email" className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-800">
            Email <span aria-hidden="true">*</span>
          </span>
          <input
            id="pegawai-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            maxLength={254}
            defaultValue={pegawai?.email ?? ""}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "pegawai-email-error" : undefined}
            className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
          />
          {errors.email ? (
            <span id="pegawai-email-error" className="mt-1 block text-xs text-rose-700">
              {errors.email}
            </span>
          ) : null}
        </label>

        {!pegawai ? (
          <label htmlFor="pegawai-password" className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-800">
              Password <span aria-hidden="true">*</span>
            </span>
            <input
              id="pegawai-password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={72}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password
                  ? "pegawai-password-error"
                  : "pegawai-password-hint"
              }
              className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
            />
            <span id="pegawai-password-hint" className="mt-1 block text-xs text-slate-500">
              Minimal 8 karakter.
            </span>
            {errors.password ? (
              <span
                id="pegawai-password-error"
                className="mt-1 block text-xs text-rose-700"
              >
                {errors.password}
              </span>
            ) : null}
          </label>
        ) : null}

        <label htmlFor="pegawai-role" className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-800">
            Role <span aria-hidden="true">*</span>
          </span>
          <select
            id="pegawai-role"
            name="role"
            required
            defaultValue={pegawai?.role ?? "USER"}
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? "pegawai-role-error" : undefined}
            className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
          >
            <option value="ADMIN">ADMIN</option>
            <option value="USER">USER</option>
            <option value="KEUANGAN">KEUANGAN</option>
          </select>
          {errors.role ? (
            <span id="pegawai-role-error" className="mt-1 block text-xs text-rose-700">
              {errors.role}
            </span>
          ) : null}
        </label>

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
            {pending ? "Menyimpan..." : "Simpan Pegawai"}
          </button>
        </footer>
      </form>
      </>
    </CenteredDialog>
  );
}

function DeletePegawaiForm({ pegawai }: { pegawai: PegawaiRow }) {
  const [state, formAction, pending] = useActionState(
    deletePegawai,
    initialState,
  );

  return (
    <form action={formAction} className="inline-flex flex-col items-end gap-1">
      <input type="hidden" name="id" value={pegawai.id} />
      <button
        type="submit"
        disabled={pending}
        aria-label={`Hapus ${pegawai.nama}`}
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

export default function PegawaiManager({
  pegawai,
}: {
  pegawai: PegawaiRow[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPegawai, setSelectedPegawai] = useState<PegawaiRow | null>(
    null,
  );

  function openCreateDialog() {
    setSelectedPegawai(null);
    setIsOpen(true);
  }

  function openEditDialog(item: PegawaiRow) {
    setSelectedPegawai(item);
    setIsOpen(true);
  }

  return (
    <>
      <section
        aria-labelledby="pegawai-list-title"
        className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
      >
        <header className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2
              id="pegawai-list-title"
              className="text-sm font-semibold text-slate-900"
            >
              Daftar Pegawai
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {pegawai.length} pegawai terdaftar
            </p>
          </div>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={openCreateDialog}
            className="inline-flex min-h-10 items-center justify-center rounded-md bg-primary-blue px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
          >
            Tambah Pegawai
          </button>
        </header>

        <div
          role="region"
          aria-labelledby="pegawai-table-caption"
          tabIndex={0}
          className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary-blue"
        >
          <table className="w-full min-w-[860px] border-collapse border border-slate-200 text-left text-sm">
            <caption id="pegawai-table-caption" className="sr-only">
              Nama, NIP, jabatan, role, dan tindakan pegawai
            </caption>
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr className="border-b border-slate-200">
                <th scope="col" className="px-4 py-3 sm:px-5">
                  Nama
                </th>
                <th scope="col" className="px-4 py-3">
                  NIP
                </th>
                <th scope="col" className="px-4 py-3">
                  Jabatan
                </th>
                <th scope="col" className="px-4 py-3">
                  Role
                </th>
                <th scope="col" className="px-4 py-3 text-right sm:px-5">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pegawai.length ? (
                pegawai.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-slate-50"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3.5 font-medium text-slate-900 sm:px-5"
                    >
                      <span className="block">{item.nama}</span>
                      <span className="mt-0.5 block text-xs font-normal text-slate-500">
                        {item.email}
                      </span>
                    </th>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-700">
                      {item.nip ?? "—"}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">
                      {item.jabatan ?? "—"}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${roleStyles[item.role]}`}
                      >
                        {item.role}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right sm:px-5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          aria-label={`Edit ${item.nama}`}
                          onClick={() => openEditDialog(item)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-300 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
                        >
                          <Pencil aria-hidden="true" className="size-3.5" />
                          Edit
                        </button>
                        <DeletePegawaiForm pegawai={item} />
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
                    Belum ada data pegawai.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {isOpen ? (
        <PegawaiDialog
          key={selectedPegawai?.id ?? "new"}
          pegawai={selectedPegawai}
          onClose={() => setIsOpen(false)}
        />
      ) : null}
    </>
  );
}
