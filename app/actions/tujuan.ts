"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isMockAdmin } from "@/lib/serverAuth";
import { db } from "@/src/prisma/db";

const amountSchema = z
  .string()
  .trim()
  .min(1, "Nilai standar wajib diisi.")
  .regex(/^\d{1,15}(?:\.\d{1,2})?$/, "Masukkan nilai Rupiah yang valid.");

const tujuanFieldsSchema = z.object({
  namaKota: z
    .string()
    .trim()
    .min(1, "Nama kota wajib diisi.")
    .max(120, "Nama kota terlalu panjang."),
  provinsi: z
    .string()
    .trim()
    .min(1, "Provinsi wajib diisi.")
    .max(120, "Nama provinsi terlalu panjang."),
  standarUH: amountSchema,
  standarPenginapan: amountSchema,
});

const createTujuanSchema = tujuanFieldsSchema;
const updateTujuanSchema = tujuanFieldsSchema.extend({
  id: z.string().uuid("ID tujuan tidak valid."),
});
const deleteTujuanSchema = z.object({
  id: z.string().uuid("ID tujuan tidak valid."),
});

type TujuanField =
  | "namaKota"
  | "provinsi"
  | "standarUH"
  | "standarPenginapan";

export type TujuanActionState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<TujuanField, string>>;
};

function requireAdmin() {
  if (!isMockAdmin()) {
    throw new Error("Forbidden: ADMIN access is required.");
  }
}

function validationError(error: z.ZodError): TujuanActionState {
  const fieldError = (field: TujuanField) =>
    error.issues.find((issue) => issue.path[0] === field)?.message;
  return {
    status: "error",
    message: "Periksa kembali data tujuan.",
    fieldErrors: {
      namaKota: fieldError("namaKota"),
      provinsi: fieldError("provinsi"),
      standarUH: fieldError("standarUH"),
      standarPenginapan: fieldError("standarPenginapan"),
    },
  };
}

function formValues(formData: FormData) {
  return {
    namaKota: formData.get("namaKota"),
    provinsi: formData.get("provinsi"),
    standarUH: formData.get("standarUH"),
    standarPenginapan: formData.get("standarPenginapan"),
  };
}

export async function createTujuan(
  _previousState: TujuanActionState,
  formData: FormData,
): Promise<TujuanActionState> {
  requireAdmin();

  const parsed = createTujuanSchema.safeParse(formValues(formData));
  if (!parsed.success) return validationError(parsed.error);

  await db.orm.public.MasterTujuan.create({
    namaKota: parsed.data.namaKota,
    provinsi: parsed.data.provinsi,
    standarUH: parsed.data.standarUH,
    standarPenginapan: parsed.data.standarPenginapan,
  });

  revalidatePath("/referensi");
  return { status: "success", message: "Tujuan berhasil ditambahkan." };
}

export async function updateTujuan(
  _previousState: TujuanActionState,
  formData: FormData,
): Promise<TujuanActionState> {
  requireAdmin();

  const parsed = updateTujuanSchema.safeParse({
    id: formData.get("id"),
    ...formValues(formData),
  });
  if (!parsed.success) return validationError(parsed.error);

  const tujuan = await db.orm.public.MasterTujuan.where({
    id: parsed.data.id,
  }).first();
  if (!tujuan) {
    return { status: "error", message: "Tujuan tidak ditemukan." };
  }

  await db.orm.public.MasterTujuan.where({ id: parsed.data.id }).update({
    namaKota: parsed.data.namaKota,
    provinsi: parsed.data.provinsi,
    standarUH: parsed.data.standarUH,
    standarPenginapan: parsed.data.standarPenginapan,
  });

  revalidatePath("/referensi");
  return { status: "success", message: "Data tujuan berhasil diperbarui." };
}

export async function deleteTujuan(
  _previousState: TujuanActionState,
  formData: FormData,
): Promise<TujuanActionState> {
  requireAdmin();

  const parsed = deleteTujuanSchema.safeParse({
    id: formData.get("id"),
  });
  if (!parsed.success) {
    return { status: "error", message: "ID tujuan tidak valid." };
  }

  const tujuan = await db.orm.public.MasterTujuan.where({
    id: parsed.data.id,
  }).first();
  if (!tujuan) {
    return { status: "error", message: "Tujuan tidak ditemukan." };
  }

  await db.orm.public.MasterTujuan.where({ id: parsed.data.id }).delete();
  revalidatePath("/referensi");
  return { status: "success", message: "Tujuan berhasil dihapus." };
}
