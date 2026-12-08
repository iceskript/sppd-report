import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import SignInForm from "@/components/auth/SignInForm";
import { getAuthenticatedUser } from "@/lib/serverAuth";

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  await connection();
  const [user, query] = await Promise.all([
    getAuthenticatedUser(),
    searchParams,
  ]);
  if (user) redirect("/");

  const providerError = query.error
    ? "Google sign-in could not be completed. Confirm the account is registered and try again."
    : undefined;

  return (
    <main className="grid min-h-dvh place-items-center bg-page-bg px-4 py-10">
      <section
        aria-labelledby="sign-in-title"
        className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <header className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary-blue">
            SPPD Report
          </p>
          <h1
            id="sign-in-title"
            className="mt-2 text-2xl font-semibold text-slate-950"
          >
            Masuk ke akun
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Gunakan akun pegawai atau akun Google yang telah didaftarkan.
          </p>
        </header>
        <SignInForm
          providerError={providerError}
          googleEnabled={Boolean(
            process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET,
          )}
        />
      </section>
    </main>
  );
}

function LoginFallback() {
  return (
    <main className="grid min-h-dvh place-items-center bg-page-bg px-4 py-10">
      <p role="status" className="text-sm text-slate-600">
        Memuat halaman masuk...
      </p>
    </main>
  );
}
