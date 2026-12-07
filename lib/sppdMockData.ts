export const sppdMockInformation = {
  number: "ST-014/SPPD/XII/2026",
  subject: "Koordinasi dan Evaluasi Program di Bandung",
  dates: "10–12 Desember 2026",
};

export const sppdMockDocuments = [
  { name: "Surat tugas", uploaded: true },
  { name: "Tiket perjalanan", uploaded: true },
  { name: "Bill hotel", uploaded: false },
  { name: "Laporan kegiatan", uploaded: false },
];

export type ExpenseRow = {
  id: string;
  name: string;
  planned: number;
  realized: number;
};

export const sppdMockExpenses: ExpenseRow[] = [
  {
    id: "transport",
    name: "Transport",
    planned: 2_500_000,
    realized: 2_250_000,
  },
  {
    id: "accommodation",
    name: "Penginapan",
    planned: 1_800_000,
    realized: 1_650_000,
  },
  {
    id: "daily-allowance",
    name: "Uang Harian",
    planned: 750_000,
    realized: 600_000,
  },
];

export const sppdMockUploads = [
  {
    id: "hotel-bill",
    title: "Upload Bill Hotel",
    description: "Bukti pembayaran penginapan",
  },
  {
    id: "ticket",
    title: "Upload Tiket",
    description: "Tiket perjalanan pergi dan pulang",
  },
  {
    id: "travel-document",
    title: "Upload Dokumen SPPD",
    description: "Surat tugas dan dokumen perjalanan",
  },
];

export const sppdMockGpsPhoto = {
  location: "Bandung, Jawa Barat",
  timestamp: "10 Des 2026 · 09:42 WIB",
};
