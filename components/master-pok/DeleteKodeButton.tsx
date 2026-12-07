"use client";

import { useActionState } from "react";
import { deleteKodeAnggaran, type PokActionState } from "@/app/actions/pok";

const initialState: PokActionState = {
  status: "idle",
  message: "",
};

type DeleteKodeButtonProps = {
  id: string;
  kode: string;
};

export default function DeleteKodeButton({
  id,
  kode,
}: DeleteKodeButtonProps) {
  const [state, formAction, pending] = useActionState(
    deleteKodeAnggaran,
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col items-end gap-1">
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        aria-label={`Hapus kode POK ${kode}`}
        disabled={pending}
        className="inline-flex min-h-9 items-center rounded-md border border-rose-200 bg-white px-3 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Menghapus..." : "Hapus"}
      </button>
      {state.status === "error" ? (
        <p aria-live="polite" className="max-w-56 text-right text-xs text-rose-700">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
