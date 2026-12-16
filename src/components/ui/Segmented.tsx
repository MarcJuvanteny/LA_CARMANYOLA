import type { ReactNode } from "react";
import { cx } from "./cx";

export interface SegmentedOption<T extends string> {
  value: T;
  label: ReactNode;
  /** Optional counter shown after the label (e.g. items in that filter). */
  count?: number;
}

export interface SegmentedProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Accessible name of the group (not shown). */
  label: string;
  className?: string;
}

/**
 * Pick one of a few options: period filters, language of a text, list views.
 * A group of toggle buttons (`aria-pressed`): Tab moves between options, Enter/Space selects.
 * Scrolls horizontally if it doesn't fit.
 */
export function Segmented<T extends string>({ options, value, onChange, label, className }: SegmentedProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cx("inline-flex max-w-full overflow-x-auto rounded-pill border border-border bg-surface p-1", className)}
    >
      {options.map((o) => {
        const actiu = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={actiu}
            onClick={() => onChange(o.value)}
            className={cx(
              "min-h-9 pointer-coarse:min-h-11 shrink-0 whitespace-nowrap rounded-pill px-3.5 text-sm transition-colors",
              actiu ? "bg-text font-semibold text-surface" : "text-text hover:bg-surface-muted",
            )}
          >
            {o.label}
            {o.count !== undefined && <span className={cx("ml-1", actiu ? "text-surface/70" : "text-muted")}>{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
