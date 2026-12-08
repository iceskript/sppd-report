"use client";

import { useActionState } from "react";
import {
  signInWithCredentials,
  signInWithGoogle,
  type SignInState,
} from "@/app/actions/auth";

const initialState: SignInState = { error: null };

export default function SignInForm({
  providerError,
  googleEnabled,
}: {
  providerError?: string;
  googleEnabled: boolean;
}) {
  const [state, formAction, pending] = useActionState(
    signInWithCredentials,
    initialState,
  );
  const [googleState, googleFormAction, googlePending] = useActionState(
    signInWithGoogle,
    initialState,
  );

  return (
    <div className="space-y-5">
      <form
        action={formAction}
        aria-labelledby="sign-in-title"
        className="space-y-5"
      >
        <label className="block" htmlFor="email">
          <span className="mb-1.5 block text-sm font-medium text-slate-800">
            Email
          </span>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            required
            maxLength={254}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
          />
        </label>

        <label className="block" htmlFor="password">
          <span className="mb-1.5 block text-sm font-medium text-slate-800">
            Kata sandi
          </span>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            maxLength={256}
            className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none transition-colors hover:border-slate-400 focus-visible:border-primary-blue focus-visible:ring-2 focus-visible:ring-primary-blue/20"
          />
        </label>

        {state.error ? (
          <p role="alert" className="text-sm text-rose-700">
            {state.error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary-blue px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Memverifikasi..." : "Masuk"}
        </button>
      </form>

      <div aria-hidden="true" className="flex items-center gap-3">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium uppercase text-slate-500">atau</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <form action={googleFormAction} aria-label="Masuk dengan Google">
        {googleState.error || providerError ? (
          <p role="alert" className="mb-3 text-sm text-rose-700">
            {googleState.error ?? providerError}
          </p>
        ) : null}
        {!googleEnabled ? (
          <p
            id="google-sign-in-setup"
            className="mb-3 text-sm text-slate-600"
          >
          </p>
        ) : null}
        <button
          type="submit"
          disabled={googlePending || !googleEnabled}
          aria-describedby={
            !googleEnabled ? "google-sign-in-setup" : undefined
          }
          className="inline-flex min-h-11 w-full items-center justify-center rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue disabled:cursor-not-allowed disabled:opacity-60"
        >
          {googlePending ? "Menghubungkan..." : "Masuk dengan Google"}
        </button>
      </form>
    </div>
  );
}
