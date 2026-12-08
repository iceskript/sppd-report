import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import PegawaiManager from "@/components/master-pegawai/PegawaiManager";
import PokPanel from "@/components/referensi/PokPanel";
import ReferensiTabs from "@/components/referensi/ReferensiTabs";
import TujuanManager from "@/components/master-tujuan/TujuanManager";
import { getAuthenticatedUser } from "@/lib/serverAuth";
import { db } from "@/src/prisma/db";

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

async function ReferensiContent() {
  await connection();

  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  if (user.role !== "ADMIN") redirect("/");

  const [kodeAnggaran, tujuan, pegawai] = await Promise.all([
    db.orm.public.KodeAnggaran
      .select("id", "kode", "uraian", "paguAnggaran")
      .orderBy((item) => item.kode.asc())
      .all(),
    db.orm.public.MasterTujuan
      .select("id", "namaKota", "provinsi", "standarUH", "standarPenginapan")
      .orderBy((item) => item.namaKota.asc())
      .all(),
    db.orm.public.User
      .select("id", "nama", "nip", "jabatan", "email", "role")
      .orderBy((item) => item.nama.asc())
      .all(),
  ]);

  const kodeAnggaranRows = kodeAnggaran.map((item) => ({
    id: item.id,
    kode: item.kode,
    uraian: item.uraian,
    paguLabel: currencyFormatter.format(Number(item.paguAnggaran)),
  }));
  const tujuanRows = tujuan.map((item) => ({
    id: item.id,
    namaKota: item.namaKota,
    provinsi: item.provinsi,
    standarUH: String(item.standarUH),
    standarPenginapan: String(item.standarPenginapan),
    standarUHLabel: currencyFormatter.format(Number(item.standarUH)),
    standarPenginapanLabel: currencyFormatter.format(
      Number(item.standarPenginapan),
    ),
  }));

  return (
    <ReferensiTabs
      anggaranPanel={<PokPanel kodeAnggaran={kodeAnggaranRows} />}
      tujuanPanel={<TujuanManager tujuan={tujuanRows} />}
      pegawaiPanel={<PegawaiManager pegawai={pegawai} />}
    />
  );
}

function ReferensiFallback() {
  return (
    <section aria-busy="true" className="space-y-5">
      <h1 className="font-heading text-2xl font-semibold text-slate-950">
        Referensi Data
      </h1>
      <p role="status" className="text-sm text-slate-500">
        Memuat data referensi...
      </p>
    </section>
  );
}

export default function ReferensiPage() {
  return (
    <Suspense fallback={<ReferensiFallback />}>
      <ReferensiContent />
    </Suspense>
  );
}
