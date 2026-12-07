"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardHeader() {
  const { user } = useAuth();

  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-slate-500">
          Sistem Perjalanan Dinas
        </p>
        <h1
          id="dashboard-title"
          className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[1.75rem]"
        >
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Ringkasan perjalanan dinas dan anggaran tahun berjalan.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <p className="text-xs text-slate-500">
          Tahun anggaran{" "}
          <span className="font-mono font-medium text-slate-700">2026</span>
        </p>
        {user.role === "ADMIN" ? (
          <Link
            href="/sppd/new"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-primary-blue px-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
          >
            <Plus aria-hidden="true" className="size-4" />
            Buat SPPD
          </Link>
        ) : null}
      </div>
    </header>
  );
}
