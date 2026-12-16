"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

export interface DialogProps {
  open: boolean;
  title: ReactNode;
  /** Called on Esc, on the close button and on a click outside. */
  onClose: () => void;
  /** Accessible name of the × button (translated by the caller). */
  closeLabel: string;
  /** Extra elements in the sticky header, before the close button. */
  actions?: ReactNode;
  children: ReactNode;
}

/**
 * Modal built on the native `<dialog>`: the browser traps focus, makes the page behind inert and closes on Esc.
 * Clicking the backdrop also closes it. The header stays visible while the content scrolls.
 */
export function Dialog({ open, title, onClose, closeLabel, actions, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-[90dvh] w-[min(560px,calc(100vw-32px))] overflow-y-auto rounded-card bg-surface p-0 text-text shadow-dialog backdrop:bg-text/40 backdrop:backdrop-blur-[2px]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-surface px-6 py-4">
        <h2 id={titleId} className="min-w-0 truncate font-body text-subtitle font-semibold">
          {title}
        </h2>
        <div className="flex shrink-0 items-center gap-2">
          {actions}
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="grid size-11 shrink-0 place-items-center rounded-pill text-[1.3rem] text-muted hover:bg-background hover:text-text"
          >
            ×
          </button>
        </div>
      </div>
      <div className="px-6 pt-5 pb-6">{children}</div>
    </dialog>
  );
}
