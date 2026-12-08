"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import type { AuthenticatedUser } from "@/lib/authTypes";
import Sidebar from "./Sidebar";

export default function MobileNavigation({
  user,
}: {
  user: AuthenticatedUser;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    const desktopViewport = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktopViewport.matches && dialogRef.current?.open) {
        dialogRef.current.close();
      }
    };

    desktopViewport.addEventListener("change", closeOnDesktop);
    return () => desktopViewport.removeEventListener("change", closeOnDesktop);
  }, []);

  function openNavigation() {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      setIsOpen(true);
    }
  }

  function closeNavigation() {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }

  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (
      event.target === event.currentTarget ||
      (event.target instanceof Element && event.target.closest("a"))
    ) {
      closeNavigation();
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Buka navigasi"
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        disabled={!mounted}
        onClick={openNavigation}
        className="grid size-10 shrink-0 place-items-center rounded-md text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue lg:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>
      {mounted
        ? createPortal(
            <dialog
              ref={dialogRef}
              id="mobile-navigation"
              aria-label="Navigasi utama"
              onClose={() => setIsOpen(false)}
              onClick={handleDialogClick}
              className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-fit max-w-none border-0 bg-transparent p-0 text-inherit shadow-none backdrop:bg-black/45 lg:hidden"
            >
              <section className="relative h-full">
                <button
                  type="button"
                  aria-label="Tutup navigasi"
                  onClick={closeNavigation}
                  className="absolute right-3 top-4 z-10 grid size-10 place-items-center rounded-md text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
                <Sidebar user={user} className="pr-4" />
              </section>
            </dialog>,
            document.body,
          )
        : null}
    </>
  );
}
