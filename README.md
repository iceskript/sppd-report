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

Requires Node 20.9+ and PostgreSQL 15+.

```bash
npm install
cp .env.example .env
# Set DATABASE_URL and a unique AUTH_SECRET in .env.
# Set AUTH_URL to the app's canonical origin (the server IP/domain in production).
npx prisma db init
npm run dev
```

Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Accounts sign in with their database email and password. Provision at least
one `ADMIN` user with a bcrypt-hashed password before deployment; the app has
no public sign-up flow. For production, run `npm run build` followed by
`npm run start` rather than `npm run dev`.

Google sign-in is limited to users already provisioned in the database, and
requires a verified Google email matching the user's database email. Add the
rotated credentials as `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`; register
`<AUTH_URL>/api/auth/callback/google` as an Authorized redirect URI in Google
Cloud Console.
