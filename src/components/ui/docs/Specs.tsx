/**
 * Layout helpers for the "Overview" story of each component: every variant and state together in one canvas,
 * each with a short note, so a component is understood without scrolling through one frame per variant.
 * Docs only: nothing here is used by the app.
 */
import type { ReactNode } from "react";

/** Rows of [name | live example | when to use it]. For small components (buttons, pills, badges). */
export function Specs({ children }: { children: ReactNode }) {
  return <div className="w-full max-w-4xl">{children}</div>;
}

export function Spec({ name, note, children }: { name: string; note: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[8rem_minmax(0,auto)_minmax(0,1fr)] items-center gap-x-5 gap-y-1 border-t border-border py-2.5 first:border-t-0 max-md:grid-cols-1">
      <p className="font-mono text-[0.75rem] font-semibold">{name}</p>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
      <p className="text-hint text-text/80">{note}</p>
    </div>
  );
}

/** A grid of captioned examples. For larger components (fields, cards, meters). */
export function Cells({ min = 260, children }: { min?: number; children: ReactNode }) {
  return (
    <div className="grid w-full items-start gap-x-6 gap-y-5" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}px, 100%), 1fr))` }}>
      {children}
    </div>
  );
}

export function Cell({ name, note, children }: { name: string; note?: ReactNode; children: ReactNode }) {
  return (
    <figure className="m-0 min-w-0">
      <div>{children}</div>
      <figcaption className="mt-2 text-hint text-text/80">
        <span className="font-mono text-[0.75rem] font-semibold text-text">{name}</span>
        {note && <> · {note}</>}
      </figcaption>
    </figure>
  );
}

/** Do / Don't pair for a component's "Usage" story. Text only; examples come from the real component next to it. */
export function Usage({ dos, donts }: { dos: ReactNode[]; donts: ReactNode[] }) {
  const list = (items: ReactNode[]) => (
    <ul className="m-0 list-none space-y-1.5 p-0 text-hint">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
  return (
    <div className="grid w-full max-w-4xl grid-cols-2 gap-4 max-md:grid-cols-1">
      <section className="rounded-card border border-verd/40 bg-verd/15 p-4">
        <h4 className="m-0 mb-2 text-hint font-semibold uppercase tracking-[0.12em] text-verd">Do</h4>
        {list(dos)}
      </section>
      <section className="rounded-card border border-granat/30 bg-granat/10 p-4">
        <h4 className="m-0 mb-2 text-hint font-semibold uppercase tracking-[0.12em] text-granat">Don’t</h4>
        {list(donts)}
      </section>
    </div>
  );
}
