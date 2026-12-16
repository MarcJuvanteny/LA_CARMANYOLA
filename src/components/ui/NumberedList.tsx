import { Rich } from "@/components/Rich";
import { cx } from "./cx";

/** Ordered list with maroon numbered circles: the AI's reasons ("per què"). Items accept **bold** markup. */
export function NumberedList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ol className={cx("space-y-3.5", className)}>
      {items.map((t, i) => (
        <li key={i} className="flex gap-3.5">
          <span
            aria-hidden
            className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-pill bg-brand text-xs font-semibold text-on-brand"
          >
            {i + 1}
          </span>
          <span className="text-body-sm leading-relaxed">
            <Rich text={t} />
          </span>
        </li>
      ))}
    </ol>
  );
}
