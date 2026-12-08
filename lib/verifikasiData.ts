import "server-only";

import { db } from "@/src/prisma/db";

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export type VerificationListItem = {
  id: string;
  noSt: string;
  pelaksana: string;
  totalRencana: number;
  totalRealisasi: number;
};

export async function getVerificationList(): Promise<VerificationListItem[]> {
  const [trips, matrixRows, verifications, users] = await Promise.all([
    db.orm.public.PerjalananDinas
      .select("id", "noSt", "status", "pelaksanaId", "createdAt")
      .all(),
    db.orm.public.BarisMatriks
      .select(
        "perjalananId",
        "totalRencana",
        "totalRealisasi",
        "statusVerifikasi",
      )
      .all(),
    db.orm.public.Verifikasi
      .select("perjalananId", "status", "createdAt")
      .all(),
    db.orm.public.User.select("id", "nama").all(),
  ]);

  const latestVerificationByTrip = new Map<
    string,
    (typeof verifications)[number]
  >();
  for (const verification of verifications) {
    const current = latestVerificationByTrip.get(verification.perjalananId);
    if (!current || verification.createdAt > current.createdAt) {
      latestVerificationByTrip.set(verification.perjalananId, verification);
    }
  }

  const userNames = new Map(users.map((user) => [user.id, user.nama]));
  const pendingTrips = new Set(
    matrixRows
      .filter(
        (row) =>
          row.statusVerifikasi === "PENDING" ||
          row.statusVerifikasi === "REVISI",
      )
      .map((row) => row.perjalananId),
  );
  const totalsByTrip = new Map<
    string,
    { planned: number; realized: number }
  >();
  for (const row of matrixRows) {
    const total = totalsByTrip.get(row.perjalananId) ?? {
      planned: 0,
      realized: 0,
    };
    total.planned += Number(row.totalRencana);
    total.realized += Number(row.totalRealisasi ?? 0);
    totalsByTrip.set(row.perjalananId, total);
  }

  return trips
    .filter((trip) => {
      const verification = latestVerificationByTrip.get(trip.id);
      return (
        trip.status === "BERJALAN" ||
        verification?.status === "PENDING" ||
        verification?.status === "REVISI" ||
        pendingTrips.has(trip.id)
      );
    })
    .map((trip) => {
      const pelaksana = userNames.get(trip.pelaksanaId);
      if (!pelaksana) {
        throw new Error(`Pelaksana for SPPD ${trip.id} was not found.`);
      }

      const totals = totalsByTrip.get(trip.id) ?? {
        planned: 0,
        realized: 0,
      };

      return {
        id: trip.id,
        noSt: trip.noSt,
        pelaksana,
        totalRencana: totals.planned,
        totalRealisasi: totals.realized,
      };
    })
    .sort((left, right) => left.noSt.localeCompare(right.noSt));
}

export type SppdReviewData = {
  id: string;
  noSt: string;
  perihal: string;
  status: string;
  pelaksana: string;
  matrixRows: {
    id: string;
    kegiatan: string;
    tujuan: string;
    budgetCode: string;
    totalRencana: number;
    totalRealisasi: number;
  }[];
  documents: {
    id: string;
    jenis: string;
    filePath: string;
    statusUpload: string;
    uploadedAt: Date | null;
  }[];
  latestVerification: {
    status: string;
    catatan: string | null;
  } | null;
};

export async function getSppdReview(
  sppdId: string,
): Promise<SppdReviewData | null> {
  const trip = await db.orm.public.PerjalananDinas
    .where({ id: sppdId })
    .select("id", "noSt", "perihal", "status", "pelaksanaId")
    .first();
  if (!trip) return null;

  const [pelaksana, matrixRows, documents, verifications, budgetCodes] =
    await Promise.all([
      db.orm.public.User.where({ id: trip.pelaksanaId })
        .select("id", "nama")
        .first(),
      db.orm.public.BarisMatriks
        .where({ perjalananId: sppdId })
        .select(
          "id",
          "kegiatan",
          "tujuan",
          "kodeAnggaranId",
          "totalRencana",
          "totalRealisasi",
        )
        .all(),
      db.orm.public.Dokumen
        .where({ perjalananId: sppdId })
        .select("id", "jenis", "filePath", "statusUpload", "uploadedAt")
        .all(),
      db.orm.public.Verifikasi
        .where({ perjalananId: sppdId })
        .select("status", "catatan", "createdAt")
        .all(),
      db.orm.public.KodeAnggaran.select("id", "kode", "uraian").all(),
    ]);

  if (!pelaksana) {
    throw new Error(`Pelaksana for SPPD ${trip.id} was not found.`);
  }

  const codesById = new Map(
    budgetCodes.map((budgetCode) => [
      budgetCode.id,
      `${budgetCode.kode} · ${budgetCode.uraian}`,
    ]),
  );
  const latestVerification = verifications.reduce<
    (typeof verifications)[number] | null
  >((latest, verification) => {
    if (!latest || verification.createdAt > latest.createdAt) {
      return verification;
    }
    return latest;
  }, null);

  return {
    id: trip.id,
    noSt: trip.noSt,
    perihal: trip.perihal,
    status: trip.status,
    pelaksana: pelaksana.nama,
    matrixRows: matrixRows.map((row) => {
      const budgetCode = codesById.get(row.kodeAnggaranId);
      if (!budgetCode) {
        throw new Error(`Budget code for matrix row ${row.id} was not found.`);
      }
      return {
        id: row.id,
        kegiatan: row.kegiatan,
        tujuan: row.tujuan,
        budgetCode,
        totalRencana: Number(row.totalRencana),
        totalRealisasi: Number(row.totalRealisasi ?? 0),
      };
    }),
    documents: documents.map((document) => ({
      id: document.id,
      jenis: document.jenis,
      filePath: document.filePath,
      statusUpload: document.statusUpload,
      uploadedAt: document.uploadedAt,
    })),
    latestVerification: latestVerification
      ? {
          status: latestVerification.status,
          catatan: latestVerification.catatan,
        }
      : null,
  };
}

export function formatRupiah(amount: number) {
  return currencyFormatter.format(amount);
}
