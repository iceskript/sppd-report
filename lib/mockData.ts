export type KpiMetric = {
  id: string;
  icon: "wallet" | "briefcase" | "chart" | "clock";
  category: string;
  title: string;
  value: string;
  change: string;
  trend: "positive" | "negative";
  sparkline: { value: number }[];
};

export const kpiMetrics: KpiMetric[] = [
  {
    id: "budget",
    icon: "wallet",
    category: "Users",
    title: "Total Anggaran",
    value: "Rp 4,82 M",
    change: "12,8%",
    trend: "positive",
    sparkline: [
      { value: 38 },
      { value: 45 },
      { value: 41 },
      { value: 54 },
      { value: 51 },
      { value: 68 },
      { value: 74 },
    ],
  },
  {
    id: "ongoing",
    icon: "briefcase",
    category: "Sessions",
    title: "SPPD Berjalan",
    value: "24",
    change: "8,2%",
    trend: "positive",
    sparkline: [
      { value: 28 },
      { value: 34 },
      { value: 31 },
      { value: 43 },
      { value: 48 },
      { value: 45 },
      { value: 58 },
    ],
  },
  {
    id: "realized",
    icon: "chart",
    category: "Revenue",
    title: "Realisasi Anggaran",
    value: "Rp 3,26 M",
    change: "5,4%",
    trend: "positive",
    sparkline: [
      { value: 26 },
      { value: 33 },
      { value: 30 },
      { value: 42 },
      { value: 40 },
      { value: 53 },
      { value: 61 },
    ],
  },
  {
    id: "verification",
    icon: "clock",
    category: "Pending",
    title: "Menunggu Verifikasi",
    value: "8",
    change: "3,1%",
    trend: "negative",
    sparkline: [
      { value: 66 },
      { value: 59 },
      { value: 63 },
      { value: 51 },
      { value: 48 },
      { value: 42 },
      { value: 37 },
    ],
  },
];

export type BudgetTrendPoint = {
  period: string;
  planned: number;
  realized: number;
};

export const budgetTrendData: BudgetTrendPoint[] = [
  { period: "1 Des", planned: 245, realized: 205 },
  { period: "2 Des", planned: 280, realized: 230 },
  { period: "3 Des", planned: 255, realized: 218 },
  { period: "4 Des", planned: 330, realized: 278 },
  { period: "5 Des", planned: 305, realized: 262 },
  { period: "6 Des", planned: 365, realized: 312 },
  { period: "7 Des", planned: 342, realized: 298 },
];

export type JourneyStatus = {
  label: string;
  count: number;
  tone: "green" | "orange" | "blue" | "muted";
  size: "wide" | "standard";
};

export const journeyStatuses: JourneyStatus[] = [
  { label: "Disetujui", count: 18, tone: "green", size: "wide" },
  { label: "Revisi", count: 4, tone: "orange", size: "standard" },
  { label: "Menunggu", count: 7, tone: "blue", size: "standard" },
  { label: "Draft", count: 3, tone: "muted", size: "wide" },
];

export type ActivityBudget = {
  id: string;
  name: string;
  amount: string;
  percentage: number;
  icon: "plane" | "building" | "briefcase" | "map";
  tone: "blue" | "orange" | "green" | "red";
};

export const activityBudgets: ActivityBudget[] = [
  {
    id: "domestic-travel",
    name: "Perjalanan Dinas Dalam Negeri",
    amount: "Rp 1,42 M",
    percentage: 78,
    icon: "plane",
    tone: "blue",
  },
  {
    id: "coordination",
    name: "Koordinasi dan Konsultasi",
    amount: "Rp 846 Jt",
    percentage: 64,
    icon: "building",
    tone: "orange",
  },
  {
    id: "technical-meeting",
    name: "Rapat Teknis dan Evaluasi",
    amount: "Rp 612 Jt",
    percentage: 52,
    icon: "briefcase",
    tone: "green",
  },
  {
    id: "field-visit",
    name: "Kunjungan Lapangan",
    amount: "Rp 384 Jt",
    percentage: 38,
    icon: "map",
    tone: "red",
  },
];

export const monthlyRealizationData: BudgetTrendPoint[] = [
  { period: "Jan", planned: 205, realized: 182 },
  { period: "Feb", planned: 248, realized: 211 },
  { period: "Mar", planned: 232, realized: 205 },
  { period: "Apr", planned: 286, realized: 248 },
  { period: "Mei", planned: 322, realized: 279 },
  { period: "Jun", planned: 301, realized: 267 },
  { period: "Jul", planned: 358, realized: 315 },
];

export type TravelStatus =
  | "Disetujui"
  | "Menunggu Verifikasi"
  | "Perlu Revisi"
  | "Draft";

export type DashboardTravel = {
  id: string;
  reference: string;
  employee: string;
  unit: string;
  destination: string;
  travelPeriod: string;
  dateTime: string;
  budget: number;
  status: TravelStatus;
};

export const dashboardTravelRecords: DashboardTravel[] = [
  {
    id: "sppd-014",
    reference: "ST-014/SPPD/XII/2026",
    employee: "Budi Santoso",
    unit: "Biro Perencanaan",
    destination: "Bandung, Jawa Barat",
    travelPeriod: "10–12 Des 2026",
    dateTime: "2026-12-10",
    budget: 5_050_000,
    status: "Disetujui",
  },
  {
    id: "sppd-013",
    reference: "ST-013/SPPD/XII/2026",
    employee: "Siti Rahmawati",
    unit: "Biro Keuangan",
    destination: "Jakarta, DKI Jakarta",
    travelPeriod: "08–09 Des 2026",
    dateTime: "2026-12-08",
    budget: 3_800_000,
    status: "Menunggu Verifikasi",
  },
  {
    id: "sppd-012",
    reference: "ST-012/SPPD/XII/2026",
    employee: "Ahmad Fauzi",
    unit: "Direktorat Kesehatan",
    destination: "Surabaya, Jawa Timur",
    travelPeriod: "05–07 Des 2026",
    dateTime: "2026-12-05",
    budget: 6_200_000,
    status: "Perlu Revisi",
  },
  {
    id: "sppd-011",
    reference: "ST-011/SPPD/XII/2026",
    employee: "Dedi Kurniawan",
    unit: "Biro Umum",
    destination: "Yogyakarta, DI Yogyakarta",
    travelPeriod: "01–02 Des 2026",
    dateTime: "2026-12-01",
    budget: 4_100_000,
    status: "Draft",
  },
  {
    id: "sppd-010",
    reference: "ST-010/SPPD/XI/2026",
    employee: "Maya Putri",
    unit: "Direktorat Perencanaan",
    destination: "Makassar, Sulawesi Selatan",
    travelPeriod: "26–28 Nov 2026",
    dateTime: "2026-11-26",
    budget: 7_250_000,
    status: "Disetujui",
  },
];
