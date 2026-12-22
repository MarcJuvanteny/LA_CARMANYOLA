import preview from "../../../.storybook/preview";
import { Cell, Cells, Usage } from "./docs/Specs";
import { Meter } from "./Meter";

const meta = preview.meta({
  title: "Components/Meter",
  component: Meter,
  parameters: { docs: { subtitle: "Used in the app: Summary, Sales, Customers." } },
  args: { value: 0.62, label: "Vendes del fricandó: 62% del total" },
  argTypes: { value: { control: { type: "range", min: 0, max: 1, step: 0.01 } } },
  decorators: [(Story) => <div className="max-w-sm">{Story()}</div>],
});

export const Overview = meta.story({
  decorators: [(Story) => <div className="w-full">{Story()}</div>],
  render: () => (
    <Cells min={260}>
      <Cell name="with a label" note="A role=meter with its value.">
        <Meter value={0.62} label="Vendes del fricandó: 62% del total" />
      </Cell>
      <Cell name="empty">
        <Meter value={0} label="Cap venda encara" />
      </Cell>
      <Cell name="full">
        <Meter value={1} label="Totes les places plenes" />
      </Cell>
      <Cell name="no label" note="Decorative: use it when the number is already written next to the bar.">
        <div className="flex items-center gap-3 text-sm">
          <span className="w-20">Fricandó</span>
          <Meter value={0.62} className="flex-1" />
          <span className="xifra w-10 text-right">62%</span>
        </div>
      </Cell>
    </Cells>
  ),
});

/** With a label it is a `role="meter"` with its value. */
/** When to use it, and what to avoid. */
export const WhenToUse = meta.story({
  parameters: { layout: "padded" },
  render: () => (
    <Usage
      dos={[
        "Show a share of something (a part of the total) next to its number.",
        "Give it a label when the number is not visible beside it.",
      ]}
      donts={[
        "A Meter with no number or label: the bar alone is hard to read.",
        "Using it for a loyalty card: use CarnetDots.",
      ]}
    />
  ),
});

export const Default = meta.story({ tags: ["!autodocs"] });

export const Empty = meta.story({
  tags: ["!autodocs"], args: { value: 0, label: "Cap venda encara" } });
export const Full = meta.story({
  tags: ["!autodocs"], args: { value: 1, label: "Totes les places plenes" } });

/** Without a label it is decorative: use it when the number is already written next to the bar. */
export const WithVisibleNumber = meta.story({
  tags: ["!autodocs"],
  args: { label: undefined },
  render: (args) => (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-28">Fricandó</span>
      <Meter {...args} className="flex-1" />
      <span className="xifra w-10 text-right">62%</span>
    </div>
  ),
});
