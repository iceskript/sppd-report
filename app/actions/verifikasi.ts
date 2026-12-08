"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireRole } from "@/lib/serverAuth";
import { db } from "@/src/prisma/db";

const sppdIdSchema = z.string().uuid("ID SPPD tidak valid.");
const catatanSchema = z
  .string()
  .trim()
  .min(1, "Catatan revisi wajib diisi.")
  .max(2000, "Catatan revisi maksimal 2.000 karakter.");

export type VerificationActionResult = {
  status: "success" | "error";
  message: string;
};

export async function approveSppd(
  sppdId: string,
): Promise<VerificationActionResult> {
  const verifier = await requireRole("KEUANGAN");
  const parsedId = sppdIdSchema.safeParse(sppdId);
  if (!parsedId.success) {
    return { status: "error", message: "ID SPPD tidak valid." };
  }

  const result = await db.transaction(async (tx) => {
    const trip = await tx.orm.public.PerjalananDinas
      .where({ id: parsedId.data })
      .first();
    if (!trip) {
      return { status: "error", message: "SPPD tidak ditemukan." } as const;
    }
    if (trip.status === "SELESAI" || trip.status === "DIVERIFIKASI") {
      return {
        status: "error",
        message: "SPPD ini sudah tidak dapat diverifikasi.",
      } as const;
    }
    const [matrixRows, verifications] = await Promise.all([
      tx.orm.public.BarisMatriks
        .where({ perjalananId: parsedId.data })
        .select("statusVerifikasi")
        .all(),
      tx.orm.public.Verifikasi
        .where({ perjalananId: parsedId.data })
        .select("status")
        .all(),
    ]);
    const canReview =
      trip.status === "BERJALAN" ||
      matrixRows.some(
        (row) =>
          row.statusVerifikasi === "PENDING" ||
          row.statusVerifikasi === "REVISI",
      ) ||
      verifications.some(
        (verification) =>
          verification.status === "PENDING" ||
          verification.status === "REVISI",
      );
    if (!canReview) {
      return {
        status: "error",
        message: "SPPD ini tidak berada dalam antrean verifikasi.",
      } as const;
    }

    await tx.orm.public.PerjalananDinas
      .where({ id: parsedId.data })
      .update({ status: "SELESAI" });
    await tx.orm.public.BarisMatriks
      .where({ perjalananId: parsedId.data })
      .update({
        statusVerifikasi: "DISETUJUI",
        catatanVerifikator: null,
      });
    await tx.orm.public.Verifikasi.create({
      status: "DISETUJUI",
      catatan: null,
      verifiedAt: new Date(),
      perjalananId: parsedId.data,
      verifikatorId: verifier.id,
    });

    return { status: "success", message: "SPPD berhasil disetujui." } as const;
  });

  if (result.status === "success") {
    revalidatePath("/verifikasi");
    revalidatePath(`/verifikasi/${parsedId.data}`);
    revalidatePath("/");
  }
  return result;
}

export async function rejectSppd(
  sppdId: string,
  catatan: string,
): Promise<VerificationActionResult> {
  const verifier = await requireRole("KEUANGAN");
  const parsed = z
    .object({ sppdId: sppdIdSchema, catatan: catatanSchema })
    .safeParse({ sppdId, catatan });
  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Catatan revisi tidak valid.",
    };
  }

  const result = await db.transaction(async (tx) => {
    const trip = await tx.orm.public.PerjalananDinas
      .where({ id: parsed.data.sppdId })
      .first();
    if (!trip) {
      return { status: "error", message: "SPPD tidak ditemukan." } as const;
    }
    if (trip.status === "SELESAI" || trip.status === "DIVERIFIKASI") {
      return {
        status: "error",
        message: "SPPD ini sudah tidak dapat direvisi.",
      } as const;
    }
    const [matrixRows, verifications] = await Promise.all([
      tx.orm.public.BarisMatriks
        .where({ perjalananId: parsed.data.sppdId })
        .select("statusVerifikasi")
        .all(),
      tx.orm.public.Verifikasi
        .where({ perjalananId: parsed.data.sppdId })
        .select("status")
        .all(),
    ]);
    const canReview =
      trip.status === "BERJALAN" ||
      matrixRows.some(
        (row) =>
          row.statusVerifikasi === "PENDING" ||
          row.statusVerifikasi === "REVISI",
      ) ||
      verifications.some(
        (verification) =>
          verification.status === "PENDING" ||
          verification.status === "REVISI",
      );
    if (!canReview) {
      return {
        status: "error",
        message: "SPPD ini tidak berada dalam antrean verifikasi.",
      } as const;
    }

    await tx.orm.public.BarisMatriks
      .where({ perjalananId: parsed.data.sppdId })
      .update({
        statusVerifikasi: "REVISI",
        catatanVerifikator: parsed.data.catatan,
      });
    await tx.orm.public.Verifikasi.create({
      status: "REVISI",
      catatan: parsed.data.catatan,
      verifiedAt: new Date(),
      perjalananId: parsed.data.sppdId,
      verifikatorId: verifier.id,
    });

    return {
      status: "success",
      message: "Catatan revisi berhasil dikirim.",
    } as const;
  });

  if (result.status === "success") {
    revalidatePath("/verifikasi");
    revalidatePath(`/verifikasi/${parsed.data.sppdId}`);
    revalidatePath("/");
  }
  return result;
}
