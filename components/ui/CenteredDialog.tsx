"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import styles from "./CenteredDialog.module.css";

type ModalWidth = "max-w-md" | "max-w-lg" | "max-w-xl";

export type CenteredDialogHandle = {
  requestClose: () => void;
};

type CenteredDialogProps = {
  titleId: string;
  descriptionId: string;
  maxWidth?: ModalWidth;
  onClose: () => void;
  children: ReactNode;
};

const CenteredDialog = forwardRef<CenteredDialogHandle, CenteredDialogProps>(
  function CenteredDialog(
    { titleId, descriptionId, maxWidth = "max-w-md", onClose, children },
    forwardedRef,
  ) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const suppressNextCloseRef = useRef(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
      setMounted(true);
    }, []);

    useEffect(() => {
      if (!mounted) return;
      const dialog = dialogRef.current;
      if (!dialog) return;

      dialog.setAttribute("closedby", "any");
      dialog.showModal();
      return () => {
        if (dialog.open) {
          suppressNextCloseRef.current = true;
          dialog.close();
        }
      };
    }, [mounted]);

    const closeDialog = useCallback(async () => {
      const dialog = dialogRef.current;
      if (!dialog?.open || dialog.hasAttribute("data-closing")) return;

      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        try {
          await Promise.race([
            Promise.allSettled(
              animations.map((animation) => animation.finished),
            ),
            new Promise<void>((resolve) => {
              timeoutId = setTimeout(resolve, 2000);
            }),
          ]);
        } finally {
          if (timeoutId) clearTimeout(timeoutId);
        }
      }

      if (!dialog.hasAttribute("data-closing")) return;
      dialog.close();
    }, []);

    const requestClose = useCallback(() => {
      void closeDialog();
    }, [closeDialog]);

    useImperativeHandle(
      forwardedRef,
      () => ({ requestClose }),
      [requestClose],
    );

    function handleOverlayClick(event: MouseEvent<HTMLDivElement>) {
      if (event.target === event.currentTarget) requestClose();
    }

    function handleClose() {
      if (suppressNextCloseRef.current) {
        suppressNextCloseRef.current = false;
        return;
      }
      onClose();
    }

    if (!mounted) return null;

    return createPortal(
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onCancel={(event) => {
          event.preventDefault();
          requestClose();
        }}
        onClose={handleClose}
        className={styles.dialog}
      >
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={handleOverlayClick}
        >
          <div
            className={`w-full ${maxWidth} bg-white rounded-lg shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto`}
            onClick={(event) => event.stopPropagation()}
          >
            {children}
          </div>
        </div>
      </dialog>,
      document.body,
    );
  },
);

CenteredDialog.displayName = "CenteredDialog";

export default CenteredDialog;
