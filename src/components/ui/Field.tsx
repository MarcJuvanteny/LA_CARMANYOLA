"use client";

import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { cx } from "./cx";

const control =
  "w-full rounded-field border border-border bg-surface px-3 text-field outline-none focus:border-brand aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50";

/** What a Field tells the control inside it: its id, what describes it, and whether it's invalid. */
interface FieldState {
  id: string;
  describedBy?: string;
  invalid: boolean;
}
const FieldContext = createContext<FieldState | null>(null);

/** Inside a Field, the control gets its id, aria-describedby (note + error) and aria-invalid automatically. */
function useFieldProps<P extends { id?: string; "aria-describedby"?: string; "aria-invalid"?: ComponentProps<"input">["aria-invalid"] }>(props: P): P {
  const field = useContext(FieldContext);
  if (!field) return props;
  return {
    ...props,
    id: props.id ?? field.id,
    "aria-describedby": props["aria-describedby"] ?? field.describedBy,
    "aria-invalid": props["aria-invalid"] ?? (field.invalid || undefined),
  };
}

/** Single-line text input, 44px high. Focus is shown by the border turning maroon; an invalid value keeps it maroon. */
export function Input({ className, ...rest }: ComponentProps<"input">) {
  return <input className={cx(control, "h-11", className)} {...useFieldProps(rest)} />;
}

/** Native select (keeps the platform picker on mobile), 44px high. */
export function Select({ className, ...rest }: ComponentProps<"select">) {
  return <select className={cx(control, "h-11", className)} {...useFieldProps(rest)} />;
}

/** Multi-line text. Set `rows` for the starting height. */
export function Textarea({ className, ...rest }: ComponentProps<"textarea">) {
  return <textarea className={cx(control, "p-3 leading-relaxed", className)} {...useFieldProps(rest)} />;
}

export interface FieldProps {
  label: ReactNode;
  /** Id of the control inside. The label points to it, and an Input/Select/Textarea inside picks it up by itself. */
  id: string;
  /** Help text under the control. */
  note?: ReactNode;
  /** Validation message. When set, the control is marked `aria-invalid` and the message is read with it. Show it after the person leaves the field, not on every keystroke. */
  error?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Label + control + optional note + optional error. The label is a small uppercase eyebrow, as in the dish editor. */
export function Field({ label, id, note, error, className, children }: FieldProps) {
  const noteId = note ? `${id}-note` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, noteId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow mb-1.5 block text-muted">
        {label}
      </label>
      <FieldContext.Provider value={{ id, describedBy, invalid: !!error }}>{children}</FieldContext.Provider>
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-hint font-semibold text-danger">
          {error}
        </p>
      )}
      {note && (
        <p id={noteId} className="mt-1 text-hint text-muted">
          {note}
        </p>
      )}
    </div>
  );
}
