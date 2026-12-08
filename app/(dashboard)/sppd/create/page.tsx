import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import CreateSppdForm from "@/components/sppd/CreateSppdForm";
import { getAuthenticatedUser } from "@/lib/serverAuth";
import { db } from "@/src/prisma/db";

async function CreateSppdContent() {
  await connection();

  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/");

  const [users, kodeAnggaran] = await Promise.all([
    db.orm.public.User.where({ role: "USER" })
      .select("id", "nama", "email")
      .orderBy((user) => user.nama.asc())
      .all(),
    db.orm.public.KodeAnggaran.select("id", "kode", "uraian")
      .orderBy((kode) => kode.kode.asc())
      .all(),
  ]);

  return (
    <section aria-labelledby="create-sppd-title" className="space-y-5">
      <header>
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="flex items-center gap-2 text-xs text-slate-500">
            <li>
              <Link
                href="/"
                className="rounded-sm hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
              >
                Dashboard
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li>
              <span aria-current="page" className="font-medium text-slate-900">
                Buat SPPD
              </span>
            </li>
          </ol>
        </nav>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Administrasi perjalanan
        </p>
        <h1
          id="create-sppd-title"
          className="mt-1 font-heading text-2xl font-semibold tracking-tight text-slate-950"
        >
          Buat SPPD
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Isi informasi surat tugas dan susun rencana biaya perjalanan.
        </p>
      </header>

      <CreateSppdForm
        users={users}
        kodeAnggaran={kodeAnggaran}
      />
    </section>
  );
}

function CreateSppdFallback() {
  return (
    <section aria-busy="true" className="space-y-3">
      <h1 className="font-heading text-2xl font-semibold text-slate-950">
        Buat SPPD
      </h1>
      <p role="status" className="text-sm text-slate-500">
        Memuat pengguna dan kode anggaran...
      </p>
    </section>
  );
}

export default function CreateSppdPage() {
  return (
    <Suspense fallback={<CreateSppdFallback />}>
      <CreateSppdContent />
    </Suspense>
  );
}
