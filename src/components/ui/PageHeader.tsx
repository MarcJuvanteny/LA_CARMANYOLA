import type { ReactNode } from "react";

export interface PageHeaderProps {
  /** The page's only h1. */
  title: string;
  subtitle?: ReactNode;
  /** Buttons aligned to the right on desktop, below the title on mobile. */
  actions?: ReactNode;
}

/** Top of every panel page: h1, optional subtitle and actions. */
export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:mb-7 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h1 className="text-display-sm text-text sm:text-display">{title}</h1>
        {subtitle && <p className="mt-1.5 text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
