import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "./cx";

export type ButtonVariant = "primary" | "outline" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-on-brand hover:bg-brand-hover",
  outline: "border border-border bg-surface text-text hover:border-text/40",
  ghost: "border border-brand/30 text-brand hover:bg-brand/5",
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-pill px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export interface ButtonProps extends ComponentProps<"button"> {
  /** `primary`: the one main action of a view. `outline`: secondary actions. `ghost`: low-emphasis or toggle actions on brand-tinted areas. */
  variant?: ButtonVariant;
  /** While an action is running: disables the button and sets `aria-busy`. Swap the label yourself ("Desa" → "Desant…"). */
  loading?: boolean;
}

/** Pill-shaped button, 44px minimum height (touch target). Defaults to `type="button"` so it never submits a form by accident. */
export function Button({ variant = "primary", loading = false, disabled, className, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={cx(base, variants[variant], className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    />
  );
}

export interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: ButtonVariant;
}

/** A Next.js `<Link>` that looks like a Button. Use it when the action navigates. */
export function ButtonLink({ variant = "primary", className, ...rest }: ButtonLinkProps) {
  return <Link className={cx(base, variants[variant], className)} {...rest} />;
}
