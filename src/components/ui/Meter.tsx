import { cx } from "./cx";

export interface MeterProps {
  /** Fraction 0–1 (clamped). */
  value: number;
  /** When set, exposed as `role="meter"` with this name. Leave it out if the number is already written next to the bar. */
  label?: string;
  className?: string;
}

/** Thin horizontal bar for a share or progress (sales per dish, campaign reach). */
export function Meter({ value, className, label }: MeterProps) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <span
      role={label ? "meter" : undefined}
      aria-label={label}
      aria-valuenow={label ? Math.round(pct) : undefined}
      aria-valuemin={label ? 0 : undefined}
      aria-valuemax={label ? 100 : undefined}
      className={cx("block h-1.5 overflow-hidden rounded-pill bg-surface-muted", className)}
    >
      <span className="block h-full rounded-pill bg-brand" style={{ width: `${pct}%` }} />
    </span>
  );
}
