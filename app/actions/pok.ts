"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/src/prisma/db";
import { isMockAdmin } from "@/lib/serverAuth";

const createKodeAnggaranSchema = z.object({
  kode: z.string().trim().min(1, "Kode wajib diisi.").max(64, "Kode terlalu panjang."),
  uraian: z
    .string()
    .trim()
    .min(1, "Uraian wajib diisi.")
    .max(500, "Uraian terlalu panjang."),
  paguAnggaran: z
    .string()
    .trim()
    .min(1, "Batas anggaran wajib diisi.")
    .regex(/^\d+$/, "Batas harus berupa angka bulat.")
    .transform(Number)
    .pipe(
      z
        .number()
        .int()
        .min(0, "Batas tidak boleh negatif.")
        .max(Number.MAX_SAFE_INTEGER, "Nilai batas anggaran terlalu besar."),
    ),
});

const deleteKodeAnggaranSchema = z.object({
  id: z.string().uuid("ID kode anggaran tidak valid."),
});

type PokField = "kode" | "uraian" | "paguAnggaran";

export type PokActionState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<PokField, string>>;
};

function requireMockAdmin() {
  if (!isMockAdmin()) {
    throw new Error("Forbidden: ADMIN access is required.");
  }
}

export async function createKodeAnggaran(
  _previousState: PokActionState,
  formData: FormData,
): Promise<PokActionState> {
  requireMockAdmin();

  const parsed = createKodeAnggaranSchema.safeParse({
    kode: formData.get("kode"),
    uraian: formData.get("uraian"),
    paguAnggaran: formData.get("paguAnggaran"),
  });

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      message: "Periksa kembali data yang dimasukkan.",
      fieldErrors: {
        kode: errors.kode?.[0],
        uraian: errors.uraian?.[0],
        paguAnggaran: errors.paguAnggaran?.[0],
      },
    };
  }

  const existing = await db.orm.public.KodeAnggaran.where({
    kode: parsed.data.kode,
  }).first();

  if (existing) {
    return {
      status: "error",
      message: "Kode POK tersebut sudah terdaftar.",
      fieldErrors: { kode: "Gunakan kode yang berbeda." },
    };
  }

  await db.orm.public.KodeAnggaran.create({
    kode: parsed.data.kode,
    uraian: parsed.data.uraian,
    paguAnggaran: String(parsed.data.paguAnggaran),
  });

  revalidatePath("/referensi");
  return { status: "success", message: "Kode POK berhasil ditambahkan." };
}

export async function deleteKodeAnggaran(
  _previousState: PokActionState,
  formData: FormData,
): Promise<PokActionState> {
  requireMockAdmin();

  const parsed = deleteKodeAnggaranSchema.safeParse({
    id: formData.get("id"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "ID kode anggaran tidak valid.",
    };
  }

  const kodeAnggaran = await db.orm.public.KodeAnggaran.first({
    id: parsed.data.id,
  });

  if (!kodeAnggaran) {
    return { status: "error", message: "Kode POK tidak ditemukan." };
  }

  const hasMatrixRows = await db.orm.public.BarisMatriks.where({
    kodeAnggaranId: parsed.data.id,
  }).first();

  if (hasMatrixRows) {
    return {
      status: "error",
      message: "Kode POK tidak dapat dihapus karena sudah digunakan dalam matriks.",
    };
  }

  await db.orm.public.KodeAnggaran.where({ id: parsed.data.id }).delete();

  revalidatePath("/referensi");
  return { status: "success", message: "Kode POK berhasil dihapus." };
}
