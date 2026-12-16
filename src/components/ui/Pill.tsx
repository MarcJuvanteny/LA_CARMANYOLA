import type { ReactNode } from "react";
import { cx } from "./cx";

/** Read-only tag for a status or attribute ("3 complets", "Temporada"). `dashed` for something pending or optional. Not interactive. */
export function Pill({ children, className, dashed }: { children: ReactNode; className?: string; dashed?: boolean }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-pill border bg-surface px-3.5 py-1.5 text-label text-text",
        dashed ? "border-dashed border-muted/50" : "border-border",
        className,
      )}
    >
      {children}
    </span>
  );
}
