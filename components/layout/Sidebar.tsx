"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  BadgeCheck,
  ClipboardList,
  Database,
  FileText,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";
import type { AuthenticatedUser, UserRole } from "@/lib/authTypes";

type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const navigationByRole: Record<UserRole, NavigationItem[]> = {
  ADMIN: [
    { label: "Dashboard", href: "/", icon: LayoutDashboard },
    { label: "Referensi Data", href: "/referensi", icon: Database },
    { label: "Buat SPPD", href: "/sppd/create", icon: ClipboardList },
    { label: "Verifikasi", href: "/verifikasi", icon: BadgeCheck },
  ],
  USER: [{ label: "Perjalanan Saya", href: "/sppd", icon: FileText }],
  KEUANGAN: [{ label: "Verifikasi", href: "/verifikasi", icon: BadgeCheck }],
};

function NavigationLinks({
  items,
  pathname,
}: {
  items: NavigationItem[];
  pathname?: string;
}) {
  return (
    <ul className="space-y-1">
      {items.map(({ label, href, icon: Icon }) => {
        const isActive =
          pathname === href ||
          (pathname !== undefined &&
            href !== "/" &&
            pathname.startsWith(`${href}/`));

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-md border-l-4 px-3 text-[0.8125rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isActive
                  ? "border-blue-500 bg-slate-800 text-white"
                  : "border-transparent text-slate-300 hover:bg-sidebar-active hover:text-white"
              }`}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              <span>{label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveNavigation({ items }: { items: NavigationItem[] }) {
  const pathname = usePathname();

  return <NavigationLinks items={items} pathname={pathname} />;
}

type SidebarProps = {
  className?: string;
  user: AuthenticatedUser;
};

export default function Sidebar({
  className = "",
  user,
}: SidebarProps) {
  const navigationItems = navigationByRole[user.role];

  return (
    <aside
      aria-label="Navigasi SPPD Report"
      className={`flex h-dvh w-60 shrink-0 flex-col overflow-y-auto border-r border-slate-700 bg-sidebar px-4 py-5 text-white ${className}`}
    >
      <header className="mb-8 border-b border-slate-700 px-2 pb-5">
        <Link
          href="/"
          aria-label="SPPD Report, Dashboard"
          className="inline-flex min-h-11 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span className="grid size-9 place-items-center rounded-md bg-primary-blue">
            <ClipboardList aria-hidden="true" className="size-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-wide">
              SPPD REPORT
            </span>
            <span className="mt-0.5 block text-[0.625rem] text-slate-400">
              Sistem perjalanan dinas
            </span>
          </span>
        </Link>
      </header>

      <nav aria-label="Menu utama">
        <p className="mb-2 px-3 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-slate-400">
          Navigasi
        </p>
        <Suspense fallback={<NavigationLinks items={navigationItems} />}>
          <ActiveNavigation items={navigationItems} />
        </Suspense>
      </nav>

      <footer className="mt-auto border-t border-slate-700 px-2 pt-4">
        <p className="text-[0.625rem] font-medium uppercase tracking-wide text-slate-400">
          Sistem administrasi
        </p>
        <p className="mt-1 text-[0.6875rem] text-slate-500">
          SPPD Report · 2026
        </p>
      </footer>
    </aside>
  );
}
