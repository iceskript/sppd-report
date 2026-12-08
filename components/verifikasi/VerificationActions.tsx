"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import {
  approveSppd,
  rejectSppd,
  type VerificationActionResult,
} from "@/app/actions/verifikasi";
import type { UserRole } from "@/lib/authTypes";

type VerificationActionsProps = {
  sppdId: string;
  role: UserRole;
};

function VerificationError({ result }: { result: VerificationActionResult }) {
  return (
    <p role="alert" className="text-sm font-medium text-red-700">
      {result.message}
    </p>
  );
}

export default function VerificationActions({
  sppdId,
  role,
}: VerificationActionsProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<VerificationActionResult | null>(null);

  if (role === "ADMIN") {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <p className="font-medium text-slate-700">
          Menunggu verifikasi Keuangan
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-5 font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 print:hidden"
        >
          Cetak Laporan
        </button>
      </div>
    );
  }

  function completeAction(result: VerificationActionResult) {
    if (result.status === "error") {
      setError(result);
      return;
    }

    router.replace("/verifikasi");
    router.refresh();
  }

  function handleApprove() {
    setError(null);
    startTransition(async () => {
      completeAction(await approveSppd(sppdId));
    });
  }

  function handleReject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const catatan = formData.get("catatan");
    if (typeof catatan !== "string") {
      setError({ status: "error", message: "Catatan revisi wajib diisi." });
      return;
    }

    setError(null);
    startTransition(async () => {
      completeAction(await rejectSppd(sppdId, catatan));
    });
  }

  return (
    <section
      aria-labelledby="verification-actions-title"
      className="rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2
        id="verification-actions-title"
        className="text-lg font-semibold text-slate-900"
      >
        Tindakan verifikasi
      </h2>
      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <form className="space-y-3" onSubmit={handleReject}>
          <div className="space-y-1.5">
            <label
              htmlFor="catatan-revisi"
              className="block text-sm font-medium text-slate-700"
            >
              Catatan revisi
            </label>
            <textarea
              id="catatan-revisi"
              name="catatan"
              rows={3}
              maxLength={2000}
              required
              aria-describedby="catatan-revisi-help"
              className="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            />
            <p id="catatan-revisi-help" className="text-xs text-slate-500">
              Jelaskan bagian yang perlu diperbaiki.
            </p>
          </div>
          {error ? <VerificationError result={error} /> : null}
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={pending}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-600 px-5 font-medium text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
            >
              {pending ? "Mengirim..." : "Minta Revisi"}
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={handleApprove}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-700 px-5 font-medium text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              {pending ? "Memproses..." : "Setujui"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
