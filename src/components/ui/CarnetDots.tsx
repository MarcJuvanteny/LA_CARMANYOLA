import { cx } from "./cx";

export interface CarnetDotsProps {
  /** Words already collected on the loyalty card. */
  filled: number;
  total?: number;
  /** Read by screen readers instead of the dots ("5 de 8 paraules"). */
  label: string;
}

/** Progress of a customer's loyalty card ("carnet"): 8 words, one dot each. */
export function CarnetDots({ filled, total = 8, label }: CarnetDotsProps) {
  return (
    <span className="inline-flex gap-[3px]" role="img" aria-label={label}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={cx("size-2 rounded-pill border border-brand", i < filled ? "bg-brand" : "bg-transparent")} />
      ))}
    </span>
  );
}
