import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

const control =
  "w-full rounded-field border border-border bg-surface px-3 text-field outline-none focus:border-brand disabled:cursor-not-allowed disabled:opacity-50";

/** Single-line text input, 44px high. Focus is shown by the border turning maroon. */
export function Input({ className, ...rest }: ComponentProps<"input">) {
  return <input className={cx(control, "h-11", className)} {...rest} />;
}

/** Native select (keeps the platform picker on mobile), 44px high. */
export function Select({ className, ...rest }: ComponentProps<"select">) {
  return <select className={cx(control, "h-11", className)} {...rest} />;
}

/** Multi-line text. Set `rows` for the starting height. */
export function Textarea({ className, ...rest }: ComponentProps<"textarea">) {
  return <textarea className={cx(control, "p-3 leading-relaxed", className)} {...rest} />;
}

export interface FieldProps {
  label: ReactNode;
  /** The id of the control inside, so the label is linked to it. */
  id: string;
  /** Help text under the control. */
  note?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Label + control + optional note. The label is a small uppercase eyebrow, as in the dish editor. */
export function Field({ label, id, note, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow mb-1.5 block text-muted">
        {label}
      </label>
      {children}
      {note && <p className="mt-1 text-hint text-muted">{note}</p>}
    </div>
  );
}
