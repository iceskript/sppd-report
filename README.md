# sppd-report

Duty travel (SPPD) reporting system for BPS Provinsi Kalimantan Timur.

Admin manages the planning matrix. Travelers fill in actual expenses and
upload evidence. Finance verifiers check completeness. Reports are generated
as PDF.

## Stack

- Next.js (App Router) + TypeScript
- PostgreSQL + Prisma 8
- Tailwind CSS

Storage, notifications, and PDF generation are not decided yet.

## Run

Requires Node 20.9+ and PostgreSQL 14+.

```bash
npm install
cp .env.example .env
# edit .env: set DATABASE_URL
npx prisma db init
npm run dev
