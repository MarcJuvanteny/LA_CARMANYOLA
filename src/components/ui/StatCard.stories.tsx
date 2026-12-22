import { Usage } from "./docs/Specs";
import preview from "../../../.storybook/preview";
import { StatCard } from "./StatCard";

const meta = preview.meta({
  title: "Components/StatCard",
  component: StatCard,
  parameters: { docs: { subtitle: "Used in the app: Summary, Sales." } },
  args: { label: "Ingressos", value: "4.320 €", note: "+12% respecte la setmana passada" },
  decorators: [(Story) => <div className="max-w-xs">{Story()}</div>],
});

/** One KPI per card, in a row as at the top of Sales. The figure uses tabular numbers so cards line up. */
export const Overview = meta.story({
  decorators: [(Story) => <div className="w-full">{Story()}</div>],
  render: () => (
    <div className="grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard label="Ingressos" value="4.320 €" note="+12% respecte la setmana passada" />
      <StatCard label="Comandes" value="287" note="41 al dia de mitjana" />
      <StatCard label="Tiquet mitjà" value="15,05 €" note="Igual que el mes passat" />
    </div>
  ),
});

/** One KPI. The figure uses tabular numbers so columns of cards line up. */
/** When to use it, and what to avoid. */
export const WhenToUse = meta.story({
  parameters: { layout: "padded" },
  render: () => (
    <Usage
      dos={[
        "One number per card, with a label and a short comparison note.",
        "Put them in a row of four on wide screens.",
      ]}
      donts={[
        "Several numbers in one card.",
        "A note that repeats the label: say how it compares (“+8% vs dimarts”).",
      ]}
    />
  ),
});

export const Default = meta.story({ tags: ["!autodocs"] });

/** A row of KPIs, as at the top of Sales. */
export const Row = meta.story({
  tags: ["!autodocs"],
  decorators: [(Story) => <div className="max-w-none">{Story()}</div>],
  render: () => (
    <div className="grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard label="Ingressos" value="4.320 €" note="+12% respecte la setmana passada" />
      <StatCard label="Comandes" value="287" note="41 al dia de mitjana" />
      <StatCard label="Tiquet mitjà" value="15,05 €" note="Igual que el mes passat" />
    </div>
  ),
});
