import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

export default function DashboardLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <div className="min-h-dvh bg-page-bg text-slate-900">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-2 focus:outline-offset-2 focus:outline-primary-blue"
      >
        Lewati ke konten utama
      </a>
      <Sidebar className="fixed inset-y-0 left-0 z-40 hidden lg:flex" />
      <div className="min-h-dvh pt-16 lg:pl-60">
        <Topbar />
        <main
          id="main-content"
          className="mx-auto w-full max-w-[1600px] px-4 pb-8 pt-6 sm:px-6 lg:px-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
