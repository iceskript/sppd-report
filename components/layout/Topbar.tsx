"use client";

import { Bell, ChevronRight, LogOut, Search } from "lucide-react";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import type { AuthenticatedUser } from "@/lib/authTypes";
import { signOutUser } from "@/app/actions/auth";
import MobileNavigation from "./MobileNavigation";

function CurrentPageTitle() {
  const pathname = usePathname();
  const pageTitle =
    pathname === "/"
      ? "Dashboard"
      : pathname.startsWith("/sppd/")
        ? "Detail SPPD"
        : pathname === "/sppd"
          ? "Perjalanan Saya"
          : pathname.startsWith("/verifikasi")
            ? "Verifikasi"
            : "Administrasi";

  return (
    <li
      aria-current="page"
      className="truncate font-semibold text-slate-900"
    >
      {pageTitle}
    </li>
  );
}

export default function Topbar({ user }: { user: AuthenticatedUser }) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="fixed inset-x-0 top-0 z-30 flex min-h-16 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:px-6 lg:left-60 lg:px-8">
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <MobileNavigation user={user} />
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-[0.8125rem]">
            <li className="hidden text-slate-500 sm:block">Beranda</li>
            <li aria-hidden="true" className="hidden text-slate-400 sm:block">
              <ChevronRight className="size-4" />
            </li>
            <Suspense
              fallback={
                <li
                  aria-current="page"
                  className="truncate font-semibold text-slate-900"
                >
                  Sistem Perjalanan Dinas
                </li>
              }
            >
              <CurrentPageTitle />
            </Suspense>
          </ol>
        </nav>
      </div>

      <div className="flex items-center gap-1 sm:gap-3">
        <button
          type="button"
          aria-label="Cari"
          className="hidden size-10 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue sm:grid"
        >
          <Search aria-hidden="true" className="size-[19px]" />
        </button>
        <button
          type="button"
          aria-label="Notifikasi, ada notifikasi baru"
          className="relative grid size-10 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
        >
          <Bell aria-hidden="true" className="size-[19px]" />
          <span
            aria-hidden="true"
            className="absolute right-2.5 top-2 size-2 rounded-full border-2 border-white bg-danger-red"
          />
        </button>
        <span
          aria-hidden="true"
          className="mx-1 hidden h-8 w-px bg-slate-200 sm:block"
        />
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span           className="grid size-9 shrink-0 place-items-center rounded-full border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-700 shadow-sm">
            {initials}
          </span>
          <span className="min-w-0 text-left">
            <span className="block truncate text-xs font-semibold text-slate-900">
              {user.name}
            </span>
            <span className="mt-1 inline-flex rounded-sm border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[0.5625rem] font-semibold tracking-[0.08em] text-blue-900">
              {user.role}
            </span>
          </span>
        </div>
        <form action={signOutUser}>
          <button
            type="submit"
            aria-label="Keluar dari akun"
            className="grid size-10 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
          >
            <LogOut aria-hidden="true" className="size-[18px]" />
          </button>
        </form>
      </div>
    </header>
  );
}
