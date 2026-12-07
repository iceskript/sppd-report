import { ChevronRight } from "lucide-react";
import Link from "next/link";
import RealisasiMatrix from "@/components/sppd/RealisasiMatrix";
import SppdDocumentsCard from "@/components/sppd/SppdDocumentsCard";
import SppdInfoCards from "@/components/sppd/SppdInfoCards";

export default function SppdMatrixPage() {
  return (
    <section aria-labelledby="sppd-matrix-title" className="space-y-6">
      <header>
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="flex items-center gap-2 text-xs text-text-muted">
            <li>
              <Link
                href="/"
                className="rounded-sm transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
              >
                Dashboard
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li>
              <span aria-current="page" className="font-medium text-text-primary">
                Detail SPPD
              </span>
            </li>
          </ol>
        </nav>
        <p className="text-xs font-medium text-text-muted">
          Perencanaan dan pertanggungjawaban biaya
        </p>
        <h1
          id="sppd-matrix-title"
          className="mt-1 text-[1.625rem] font-semibold tracking-[-0.04em] text-text-primary sm:text-[1.875rem]"
        >
          Matriks Rencana & Realisasi
        </h1>
      </header>

      <SppdInfoCards />

      <section
        aria-label="Matriks biaya dan dokumen perjalanan"
        className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3"
      >
        <RealisasiMatrix />
        <SppdDocumentsCard />
      </section>
    </section>
  );
}
