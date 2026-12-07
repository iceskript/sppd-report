"use server";

import bcrypt from "bcrypt";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isMockAdmin } from "@/lib/serverAuth";
import { db } from "@/src/prisma/db";

const roleSchema = z.enum(["ADMIN", "USER", "KEUANGAN"]);

const pegawaiFieldsSchema = z.object({
  nama: z.string().trim().min(1, "Nama wajib diisi.").max(120, "Nama terlalu panjang."),
  nip: z.string().trim().min(1, "NIP wajib diisi.").max(32, "NIP terlalu panjang."),
  jabatan: z
    .string()
    .trim()
    .min(1, "Jabatan wajib diisi.")
    .max(120, "Jabatan terlalu panjang."),
  email: z
    .email("Format email tidak valid.")
    .max(254, "Email terlalu panjang.")
    .transform((email) => email.trim().toLowerCase()),
  role: roleSchema,
});

const createPegawaiSchema = pegawaiFieldsSchema.extend({
  password: z
    .string()
    .min(8, "Password minimal 8 karakter.")
    .refine(
      (password) => Buffer.byteLength(password, "utf8") <= 72,
      "Password maksimal 72 byte.",
    ),
});

const updatePegawaiSchema = pegawaiFieldsSchema.extend({
  id: z.string().uuid("ID pegawai tidak valid."),
});

const deletePegawaiSchema = z.object({
  id: z.string().uuid("ID pegawai tidak valid."),
});

type PegawaiField = "nama" | "nip" | "jabatan" | "email" | "role" | "password";

export type PegawaiActionState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<PegawaiField, string>>;
};

function requireAdmin() {
  if (!isMockAdmin()) {
    throw new Error("Forbidden: ADMIN access is required.");
  }
}

function validationError(
  error: z.ZodError,
): PegawaiActionState {
  const fieldError = (field: PegawaiField) =>
    error.issues.find((issue) => issue.path[0] === field)?.message;
  return {
    status: "error",
    message: "Periksa kembali data pegawai.",
    fieldErrors: {
      nama: fieldError("nama"),
      nip: fieldError("nip"),
      jabatan: fieldError("jabatan"),
      email: fieldError("email"),
      role: fieldError("role"),
      password: fieldError("password"),
    },
  };
}

export async function createPegawai(
  _previousState: PegawaiActionState,
  formData: FormData,
): Promise<PegawaiActionState> {
  requireAdmin();

  const parsed = createPegawaiSchema.safeParse({
    nama: formData.get("nama"),
    nip: formData.get("nip"),
    jabatan: formData.get("jabatan"),
    email: formData.get("email"),
    role: formData.get("role"),
    password: formData.get("password"),
  });

  if (!parsed.success) return validationError(parsed.error);

  const [existingEmail, existingNip] = await Promise.all([
    db.orm.public.User.where({ email: parsed.data.email }).first(),
    db.orm.public.User.where({ nip: parsed.data.nip }).first(),
  ]);

  if (existingEmail || existingNip) {
    return {
      status: "error",
      message: "Email atau NIP sudah terdaftar.",
      fieldErrors: {
        email: existingEmail ? "Gunakan email yang berbeda." : undefined,
        nip: existingNip ? "Gunakan NIP yang berbeda." : undefined,
      },
    };
  }

  const password = await bcrypt.hash(parsed.data.password, 12);
  await db.orm.public.User.create({
    nama: parsed.data.nama,
    nip: parsed.data.nip,
    jabatan: parsed.data.jabatan,
    email: parsed.data.email,
    password,
    role: parsed.data.role,
  });

  revalidatePath("/referensi");
  return { status: "success", message: "Pegawai berhasil ditambahkan." };
}

export async function updatePegawai(
  _previousState: PegawaiActionState,
  formData: FormData,
): Promise<PegawaiActionState> {
  requireAdmin();

  const parsed = updatePegawaiSchema.safeParse({
    id: formData.get("id"),
    nama: formData.get("nama"),
    nip: formData.get("nip"),
    jabatan: formData.get("jabatan"),
    email: formData.get("email"),
    role: formData.get("role"),
  });

  if (!parsed.success) return validationError(parsed.error);

  const user = await db.orm.public.User.where({ id: parsed.data.id }).first();
  if (!user) {
    return { status: "error", message: "Pegawai tidak ditemukan." };
  }

  if (user.role === "ADMIN" && parsed.data.role !== "ADMIN") {
    const admins = await db.orm.public.User.where({ role: "ADMIN" }).all();
    if (admins.length <= 1) {
      return {
        status: "error",
        message: "Admin terakhir tidak dapat diubah role-nya.",
        fieldErrors: { role: "Simpan setidaknya satu akun ADMIN." },
      };
    }
  }

  const [existingEmail, existingNip] = await Promise.all([
    db.orm.public.User.where({ email: parsed.data.email }).first(),
    db.orm.public.User.where({ nip: parsed.data.nip }).first(),
  ]);

  if (
    (existingEmail && existingEmail.id !== parsed.data.id) ||
    (existingNip && existingNip.id !== parsed.data.id)
  ) {
    return {
      status: "error",
      message: "Email atau NIP sudah digunakan pegawai lain.",
      fieldErrors: {
        email:
          existingEmail && existingEmail.id !== parsed.data.id
            ? "Gunakan email yang berbeda."
            : undefined,
        nip:
          existingNip && existingNip.id !== parsed.data.id
            ? "Gunakan NIP yang berbeda."
            : undefined,
      },
    };
  }

  await db.orm.public.User.where({ id: parsed.data.id }).update({
    nama: parsed.data.nama,
    nip: parsed.data.nip,
    jabatan: parsed.data.jabatan,
    email: parsed.data.email,
    role: parsed.data.role,
  });

  revalidatePath("/referensi");
  return { status: "success", message: "Data pegawai berhasil diperbarui." };
}

export async function deletePegawai(
  _previousState: PegawaiActionState,
  formData: FormData,
): Promise<PegawaiActionState> {
  requireAdmin();

  const parsed = deletePegawaiSchema.safeParse({
    id: formData.get("id"),
  });
  if (!parsed.success) {
    return { status: "error", message: "ID pegawai tidak valid." };
  }

  const user = await db.orm.public.User.where({ id: parsed.data.id }).first();
  if (!user) {
    return { status: "error", message: "Pegawai tidak ditemukan." };
  }

  if (user.role === "ADMIN") {
    const admins = await db.orm.public.User.where({ role: "ADMIN" }).all();
    if (admins.length <= 1) {
      return {
        status: "error",
        message: "Admin terakhir tidak dapat dihapus.",
      };
    }
  }

  const [hasTrips, hasVerifications] = await Promise.all([
    db.orm.public.PerjalananDinas.where({ pelaksanaId: parsed.data.id }).first(),
    db.orm.public.Verifikasi.where({ verifikatorId: parsed.data.id }).first(),
  ]);

  if (hasTrips || hasVerifications) {
    return {
      status: "error",
      message: "Pegawai tidak dapat dihapus karena sudah digunakan pada data perjalanan atau verifikasi.",
    };
  }

  await db.orm.public.User.where({ id: parsed.data.id }).delete();
  revalidatePath("/referensi");
  return { status: "success", message: "Pegawai berhasil dihapus." };
}
