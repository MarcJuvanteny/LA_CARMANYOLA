import type { ReactNode } from "react";

/** Lets a wide table scroll horizontally on mobile, bleeding to the Card's edges. Put it directly inside a Card. */
export function TableWrap({ children }: { children: ReactNode }) {
  return <div className="-mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6">{children}</div>;
}

/** Class for header cells: `<th className={th}>`. */
export const th = "eyebrow px-2 pb-3 pt-1 text-left text-text first:pl-2";
/** Class for body cells: `<td className={td}>`. */
export const td = "border-t border-border px-2 py-3.5 align-middle";
