import type { ComponentProps, ReactNode } from "react";
import { Isotip } from "@/components/brand/Isotip";
import { cx } from "./cx";

/** White surface for the owner's own data. Renders a `<section>`, so give it a heading (CardTitle). */
export function Card({ className, children, ...rest }: ComponentProps<"section">) {
  return (
    <section className={cx("rounded-card bg-surface p-5 sm:p-6", className)} {...rest}>
      {children}
    </section>
  );
}

/** Surface for what the AI proposes or writes: a thin border, plus an AiEyebrow that says it comes from the AI. */
export function AiCard({ className, children, ...rest }: ComponentProps<"section">) {
  return (
    <section className={cx("rounded-card bg-surface p-5 ring-1 ring-border ring-inset sm:p-6", className)} {...rest}>
      {children}
    </section>
  );
}

/** Small uppercase label with the brand isotype on yellow: marks content written by the AI. */
export function AiEyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx("eyebrow flex items-center gap-2 text-brand", className)}>
      <span className="grid size-6 shrink-0 place-items-center rounded-pill bg-accent" aria-hidden>
        <Isotip className="size-3.5" />
      </span>
      <span>{children}</span>
    </p>
  );
}

/** Card heading in the brand display font. Use `as="h3"` when the card sits under a section h2. */
export function CardTitle({ children, className, as: Tag = "h2" }: { children: ReactNode; className?: string; as?: "h2" | "h3" }) {
  return <Tag className={cx("titol-seccio text-title text-text", className)}>{children}</Tag>;
}
