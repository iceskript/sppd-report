"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { createPortal } from "react-dom";
import {
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  LoaderCircle,
  Plus,
  X,
} from "lucide-react";
import { sppdMockExpenses } from "@/lib/sppdMockData";
import FileDropzone from "./FileDropzone";
import styles from "@/components/ui/CenteredDialog.module.css";

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) {
    return supportsDisplayTransition;
  }

  if (
    !window.CSS?.supports("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    supportsDisplayTransition = false;
    return supportsDisplayTransition;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  const initialDisplay = window.getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition =
    initialDisplay === "block" &&
    window.getComputedStyle(probe).display === "block";
  probe.remove();

  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports("overlay", "auto") && canTransitionDisplay();
}

export default function RealisasiMatrix() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timeoutIds = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [rows, setRows] = useState(sppdMockExpenses);
  const [selectedItem, setSelectedItem] = useState("");
  const [amount, setAmount] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<"saving" | "success" | null>(null);
  const [dropzoneKey, setDropzoneKey] = useState(0);
  const [mounted, setMounted] = useState(false);

  const isReady =
    selectedItem !== "" &&
    amount.trim() !== "" &&
    Number.isFinite(Number(amount)) &&
    Number(amount) > 0;

  useEffect(
    () => () => {
      timeoutIds.current.forEach((timeoutId) => clearTimeout(timeoutId));
    },
    [],
  );

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  function openDialog() {
    setSelectedItem("");
    setAmount("");
    setDropzoneKey((current) => current + 1);
    dialogRef.current?.setAttribute("closedby", "any");
    dialogRef.current?.showModal();
  }

  async function closeDialog() {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.hasAttribute("data-closing")) {
      return;
    }

    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });

      if (animations.length > 0) {
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        try {
          await Promise.race([
            Promise.allSettled(
              animations.map((animation) => animation.finished),
            ),
            new Promise<void>((resolve) => {
              timeoutId = setTimeout(resolve, 2000);
            }),
          ]);
        } finally {
          if (timeoutId) {
            clearTimeout(timeoutId);
          }
        }
      }

      if (!dialog.hasAttribute("data-closing")) {
        return;
      }
      dialog.removeAttribute("data-closing");
    }

    dialog.close();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isReady) {
      return;
    }

    const itemId = selectedItem;
    const submittedAmount = Number(amount);

    void closeDialog();
    setIsSaving(true);
    setToast("saving");

    timeoutIds.current.push(
      setTimeout(() => {
        setRows((currentRows) =>
          currentRows.map((row) =>
            row.id === itemId
              ? { ...row, realized: row.realized + submittedAmount }
              : row,
          ),
        );
        setIsSaving(false);
        setToast("success");
        timeoutIds.current.push(
          setTimeout(() => setToast(null), 3500),
        );
      }, 1500),
    );
  }

  const totalPlanned = rows.reduce((total, row) => total + row.planned, 0);
  const totalRealized = rows.reduce((total, row) => total + row.realized, 0);

  return (
    <>
      <article
        aria-labelledby="matrix-table-title"
        className="min-w-0 rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="matrix-table-title"
              className="text-base font-semibold text-text-primary"
            >
              Matriks Biaya
            </h2>
            <p className="mt-1 text-xs text-text-muted">
              Perbandingan rencana dan realisasi perjalanan
            </p>
          </div>
          <button
            type="button"
            onClick={openDialog}
            disabled={!mounted || isSaving}
            className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary-blue px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus aria-hidden="true" className="size-4" />
            Tambah Realisasi
          </button>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Matriks biaya rencana dan realisasi dalam rupiah
            </caption>
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200 text-xs text-slate-600">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Item Biaya
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Rencana (Rp)
                </th>
                <th scope="col" className="py-3 pl-4 text-right font-medium">
                  Realisasi (Rp)
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-slate-100 transition-colors duration-150 last:border-0 hover:bg-slate-50"
                >
                  <th
                    scope="row"
                    className="py-4 pr-4 font-medium text-slate-900"
                  >
                    {row.name}
                  </th>
                  <td className="px-4 py-4 text-right font-mono tabular-nums text-slate-600">
                    {rupiahFormatter.format(row.planned)}
                  </td>
                  <td className="py-4 pl-4 text-right font-mono font-medium tabular-nums text-slate-900">
                    {rupiahFormatter.format(row.realized)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-slate-200 bg-slate-50">
                <th scope="row" className="py-3 pr-4 text-xs font-semibold">
                  Total
                </th>
                <td className="px-4 py-3 text-right font-mono text-xs font-semibold tabular-nums text-slate-600">
                  {rupiahFormatter.format(totalPlanned)}
                </td>
                <td className="py-3 pl-4 text-right font-mono text-xs font-semibold tabular-nums text-slate-900">
                  {rupiahFormatter.format(totalRealized)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </article>

      {mounted
        ? createPortal(
            <dialog
              ref={dialogRef}
              aria-labelledby="realisasi-dialog-title"
              aria-describedby="realisasi-dialog-description"
              onCancel={(event) => {
                event.preventDefault();
                void closeDialog();
              }}
              className={styles.dialog}
            >
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                onClick={() => void closeDialog()}
              >
                <section
                  className="w-full max-w-lg bg-white rounded-lg shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto border border-slate-200"
                  onClick={(event) => event.stopPropagation()}
                >
                  <header className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-5 sm:px-7">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-md bg-blue-50 text-blue-900">
                        <ClipboardList aria-hidden="true" className="size-5" />
                      </span>
                      <div>
                        <h2
                          id="realisasi-dialog-title"
                          className="text-lg font-semibold text-slate-900"
                        >
                          Input Realisasi Biaya
                        </h2>
                        <p
                          id="realisasi-dialog-description"
                          className="mt-1 text-xs text-text-muted"
                        >
                          Tambahkan nominal dan bukti pengeluaran.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Tutup dialog"
                      onClick={() => void closeDialog()}
                      className="grid size-10 shrink-0 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
                    >
                      <X aria-hidden="true" className="size-5" />
                    </button>
                  </header>

                  <form
                    aria-labelledby="realisasi-dialog-title"
                    onSubmit={handleSubmit}
                    className="space-y-5 px-5 py-5 sm:px-7 sm:py-6"
                  >
                    <label className="block" htmlFor="expense-item">
                      <span className="mb-2 block text-sm font-medium text-text-primary">
                        Pilih Item Biaya <span aria-hidden="true">*</span>
                      </span>
                      <span className="relative block">
                        <select
                          id="expense-item"
                          name="expense-item"
                          required
                          autoFocus
                          value={selectedItem}
                          onChange={(event) =>
                            setSelectedItem(event.currentTarget.value)
                          }
                          className="min-h-12 w-full appearance-none rounded-md border border-slate-300 bg-white px-4 pr-10 text-base text-slate-900 outline-none transition-colors duration-150 hover:border-slate-500 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
                        >
                          <option value="" disabled>
                            Pilih item biaya
                          </option>
                          {rows.map((row) => (
                            <option key={row.id} value={row.id}>
                              {row.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-text-muted"
                        />
                      </span>
                    </label>

                    <label className="block" htmlFor="realization-amount">
                      <span className="mb-2 block text-sm font-medium text-text-primary">
                        Nominal Realisasi <span aria-hidden="true">*</span>
                      </span>
                      <span className="flex min-h-12 items-center rounded-md border border-slate-300 bg-white transition-colors duration-150 focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/20">
                        <span
                          aria-hidden="true"
                          className="pl-4 text-sm font-medium text-text-muted"
                        >
                          Rp
                        </span>
                        <input
                          id="realization-amount"
                          name="realization-amount"
                          type="number"
                          min="1"
                          step="1"
                          inputMode="numeric"
                          required
                          value={amount}
                          onChange={(event) =>
                            setAmount(event.currentTarget.value)
                          }
                          aria-describedby="realization-amount-help"
                          className="min-h-12 w-full rounded-md bg-transparent px-3 font-mono text-base tabular-nums text-slate-900 outline-none"
                          placeholder="0"
                        />
                      </span>
                      <span
                        id="realization-amount-help"
                        className="mt-1.5 block text-xs text-text-muted"
                      >
                        Masukkan jumlah dalam rupiah.
                      </span>
                    </label>

                    <FileDropzone
                      key={dropzoneKey}
                      title="Upload Bukti"
                      description="Pilih foto atau PDF sebagai bukti"
                    />

                    <footer className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
                      <button
                        type="button"
                        onClick={() => void closeDialog()}
                        className="min-h-10 rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        disabled={!isReady}
                        className="min-h-10 rounded-md bg-primary-blue px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue disabled:cursor-not-allowed disabled:bg-primary-blue/40"
                      >
                        Simpan Realisasi
                      </button>
                    </footer>
                  </form>
                </section>
              </div>
            </dialog>,
            document.body,
          )
        : null}

      {toast ? (
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="fixed bottom-5 right-5 z-50 flex max-w-[calc(100vw-2.5rem)] items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900"
        >
          {toast === "saving" ? (
            <LoaderCircle
              aria-hidden="true"
              className="size-5 shrink-0 animate-spin text-primary-blue"
            />
          ) : (
            <CheckCircle2
              aria-hidden="true"
              className="size-5 shrink-0 text-success-green"
            />
          )}
          {toast === "saving"
            ? "Menyimpan realisasi..."
            : "Realisasi berhasil disimpan."}
        </p>
      ) : null}
    </>
  );
}
