import type { ReactNode } from "react";
import { Card } from "./Card";

export interface StatCardProps {
  label: string;
  /** Already formatted ("4.320 €", "38%"). Numbers use tabular figures. */
  value: string;
  /** Context for the figure: comparison, period, source. */
  note: ReactNode;
}

/** One KPI: label, big figure, short note. Place several in a grid. */
export function StatCard({ label, value, note }: StatCardProps) {
  return (
    <Card className="!p-5">
      <p className="eyebrow text-muted">{label}</p>
      <p className="xifra mt-1.5 text-kpi text-text">{value}</p>
      <p className="mt-3 text-caption text-muted">{note}</p>
    </Card>
  );
}
