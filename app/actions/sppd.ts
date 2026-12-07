"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { isMockAdmin } from "@/lib/serverAuth";
import { db } from "@/src/prisma/db";

const dateOnlySchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal tidak valid.")
  .refine((value) => {
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }, "Tanggal tidak valid.");

const amountSchema = z
  .string()
  .trim()
  .regex(/^\d+$/, "Nominal harus berupa angka bulat.")
  .transform(Number)
  .pipe(z.number().int().min(0).max(1_000_000_000_000));

const matrixRowSchema = z.object({
  kodeAnggaranId: z.string().uuid("Pilih kode anggaran."),
  kegiatan: z.string().trim().min(1, "Kegiatan wajib diisi.").max(500),
  tujuan: z.string().trim().min(1, "Tujuan wajib diisi.").max(500),
  jumlahOh: z
    .string()
    .trim()
    .regex(/^\d+$/, "Jumlah OH harus berupa angka bulat.")
    .transform(Number)
    .pipe(z.number().int().min(1).max(100_000)),
  uh: amountSchema,
  representatif: amountSchema,
  transport: amountSchema,
  penginapan: amountSchema,
});

const createSppdSchema = z.object({
  noSt: z
    .string()
    .trim()
    .min(1, "Nomor ST wajib diisi.")
    .max(128, "Nomor ST terlalu panjang."),
  perihal: z
    .string()
    .trim()
    .min(1, "Perihal wajib diisi.")
    .max(500, "Perihal terlalu panjang."),
  tanggalMulai: dateOnlySchema,
  tanggalSelesai: dateOnlySchema,
  pelaksanaId: z.string().uuid("Pilih pelaksana."),
  rows: z.array(matrixRowSchema).min(1, "Tambahkan minimal satu baris matriks."),
});

export type CreateSppdActionState = {
  status: "idle" | "error";
  message: string;
};

function isAdmin() {
  if (!isMockAdmin()) {
    redirect("/");
  }
}

function dateInputToUtcDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export async function createSPPD(
  _previousState: CreateSppdActionState,
  formData: FormData,
): Promise<CreateSppdActionState> {
  isAdmin();

  const rawRows = formData.get("rows");
  let rows: unknown;

  if (typeof rawRows === "string") {
    try {
      rows = JSON.parse(rawRows);
    } catch (error) {
      if (!(error instanceof SyntaxError)) {
        throw error;
      }
    }
  }

  const parsed = createSppdSchema.safeParse({
    noSt: formData.get("noSt"),
    perihal: formData.get("perihal"),
    tanggalMulai: formData.get("tanggalMulai"),
    tanggalSelesai: formData.get("tanggalSelesai"),
    pelaksanaId: formData.get("pelaksanaId"),
    rows,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Periksa kembali data SPPD.",
    };
  }

  if (parsed.data.tanggalSelesai < parsed.data.tanggalMulai) {
    return {
      status: "error",
      message: "Tanggal selesai tidak boleh sebelum tanggal mulai.",
    };
  }

  const result = await db.transaction(async (tx) => {
    const existingSppd = await tx.orm.public.PerjalananDinas.where({
      noSt: parsed.data.noSt,
    }).first();

    if (existingSppd) {
      return {
        status: "error",
        message: "Nomor ST tersebut sudah terdaftar.",
      } as const;
    }

    const pelaksana = await tx.orm.public.User
      .where({ id: parsed.data.pelaksanaId, role: "USER" })
      .select("id", "nama")
      .first();

    if (!pelaksana) {
      return {
        status: "error",
        message: "Pelaksana tidak ditemukan atau bukan pengguna USER.",
      } as const;
    }

    const kodeAnggaranIds = new Set<string>();
    for (const row of parsed.data.rows) {
      if (!kodeAnggaranIds.has(row.kodeAnggaranId)) {
        const kode = await tx.orm.public.KodeAnggaran
          .where({ id: row.kodeAnggaranId })
          .select("id")
          .first();

        if (!kode) {
          return {
            status: "error",
            message: "Salah satu kode anggaran tidak lagi tersedia.",
          } as const;
        }

        kodeAnggaranIds.add(kode.id);
      }
    }

    const perjalanan = await tx.orm.public.PerjalananDinas.create({
      noSt: parsed.data.noSt,
      perihal: parsed.data.perihal,
      pelaksanaId: pelaksana.id,
    });

    for (const row of parsed.data.rows) {
      const totalRencana =
        row.uh + row.representatif + row.transport + row.penginapan;

      await tx.orm.public.BarisMatriks.create({
        kodeAnggaranId: row.kodeAnggaranId,
        kegiatan: row.kegiatan,
        tujuan: row.tujuan,
        jumlahOh: row.jumlahOh,
        uhRencana: String(row.uh),
        representatif: String(row.representatif),
        transportRencana: String(row.transport),
        penginapanRencana: String(row.penginapan),
        totalRencana: String(totalRencana),
        pelaksanaNama: pelaksana.nama,
        tanggalMulai: dateInputToUtcDate(parsed.data.tanggalMulai),
        tanggalSelesai: dateInputToUtcDate(parsed.data.tanggalSelesai),
        perjalananId: perjalanan.id,
      });
    }

    return { status: "success", id: perjalanan.id } as const;
  });

  if (result.status === "error") {
    return { status: "error", message: result.message };
  }

  redirect(`/sppd/${result.id}`);
}
