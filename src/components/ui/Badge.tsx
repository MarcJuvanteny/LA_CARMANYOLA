import type { ReactNode } from "react";
import { cx } from "./cx";

/** Small yellow counter next to a nav item ("3 to review"). Add visually-hidden text if the number alone isn't clear. */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "grid h-5 min-w-5 place-items-center rounded-pill bg-accent px-1.5 text-micro font-semibold text-brand",
        className,
      )}
    >
      {children}
    </span>
  );
}
