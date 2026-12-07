"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { createKodeAnggaran, type PokActionState } from "@/app/actions/pok";
import CenteredDialog, {
  type CenteredDialogHandle,
} from "@/components/ui/CenteredDialog";

const initialState: PokActionState = {
  status: "idle",
  message: "",
};

type AddPokDialogProps = {
  onClose: () => void;
};

function AddPokDialogContent({ onClose }: AddPokDialogProps) {
  const dialogRef = useRef<CenteredDialogHandle>(null);
  const [state, formAction, pending] = useActionState(
    createKodeAnggaran,
    initialState,
  );
  const fieldErrors = state.fieldErrors ?? {};

  useEffect(() => {
    if (state.status === "success") {
      dialogRef.current?.requestClose();
    }
  }, [state.status]);

  return (
    <CenteredDialog
      ref={dialogRef}
      titleId="add-pok-title"
      descriptionId="add-pok-description"
      maxWidth="max-w-lg"
      onClose={onClose}
    >
      <>
            <header className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
              <div>
                <h2
                  id="add-pok-title"
                  className="font-display text-lg font-semibold text-slate-950"
                >
                  Tambah Anggaran
                </h2>
                <p
                  id="add-pok-description"
                  className="mt-1 text-sm text-slate-600"
                >
                  Masukkan kode anggaran dan pagu yang akan didaftarkan.
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup form Tambah POK"
                onClick={() => dialogRef.current?.requestClose()}
                className="grid size-9 shrink-0 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </header>

            <form
              action={formAction}
              aria-labelledby="add-pok-title"
              className="space-y-4 px-5 py-5 sm:px-6"
            >
              <label htmlFor="pok-kode" className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-800">
                  Kode
                </span>
                <input
                  id="pok-kode"
                  name="kode"
                  type="text"
                  required
                  maxLength={64}
                  autoFocus
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-invalid={Boolean(fieldErrors.kode)}
                  aria-describedby={
                    fieldErrors.kode ? "pok-kode-error" : undefined
                  }
                  className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors placeholder:text-slate-400 hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
                />
                {fieldErrors.kode ? (
                  <span
                    id="pok-kode-error"
                    className="mt-1 block text-xs text-rose-700"
                  >
                    {fieldErrors.kode}
                  </span>
                ) : null}
              </label>

              <label htmlFor="pok-uraian" className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-800">
                  Uraian
                </span>
                <textarea
                  id="pok-uraian"
                  name="uraian"
                  required
                  maxLength={500}
                  rows={3}
                  aria-invalid={Boolean(fieldErrors.uraian)}
                  aria-describedby={
                    fieldErrors.uraian ? "pok-uraian-error" : undefined
                  }
                  className="w-full resize-y rounded-md border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-950 outline-none transition-colors placeholder:text-slate-400 hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
                />
                {fieldErrors.uraian ? (
                  <span
                    id="pok-uraian-error"
                    className="mt-1 block text-xs text-rose-700"
                  >
                    {fieldErrors.uraian}
                  </span>
                ) : null}
              </label>

              <label htmlFor="pok-pagu" className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-800">
                  Batas Anggaran (Rp)
                </span>
                <input
                  id="pok-pagu"
                  name="paguAnggaran"
                  type="number"
                  placeholder="Batas Anggaran"
                  min="0"
                  step="1"
                  inputMode="numeric"
                  required
                  aria-invalid={Boolean(fieldErrors.paguAnggaran)}
                  aria-describedby={
                    fieldErrors.paguAnggaran ? "pok-pagu-error" : undefined
                  }
                  className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 font-mono text-base tabular-nums text-slate-950 outline-none transition-colors placeholder:text-slate-400 hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
                />
                {fieldErrors.paguAnggaran ? (
                  <span
                    id="pok-pagu-error"
                    className="mt-1 block text-xs text-rose-700"
                  >
                    {fieldErrors.paguAnggaran}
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
                  {pending ? "Menyimpan..." : "Simpan Anggaran"}
                </button>
              </footer>
            </form>
      </>
    </CenteredDialog>
  );
}

export default function AddPokDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex min-h-10 items-center justify-center rounded-md bg-primary-blue px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
      >
        Tambah Anggaran
      </button>
      {isOpen ? (
        <AddPokDialogContent onClose={() => setIsOpen(false)} />
      ) : null}
    </>
  );
}
