import preview from "../../../.storybook/preview";
import { Meter } from "./Meter";

const meta = preview.meta({
  title: "Components/Meter",
  component: Meter,
  parameters: { docs: { subtitle: "Used in the app: Summary, Sales, Customers." } },
  args: { value: 0.62, label: "Vendes del fricandó: 62% del total" },
  argTypes: { value: { control: { type: "range", min: 0, max: 1, step: 0.01 } } },
  decorators: [(Story) => <div className="max-w-sm">{Story()}</div>],
});

/** With a label it is a `role="meter"` with its value. */
export const Default = meta.story({});

export const Empty = meta.story({ args: { value: 0, label: "Cap venda encara" } });
export const Full = meta.story({ args: { value: 1, label: "Totes les places plenes" } });

/** Without a label it is decorative: use it when the number is already written next to the bar. */
export const WithVisibleNumber = meta.story({
  args: { label: undefined },
  render: (args) => (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-28">Fricandó</span>
      <Meter {...args} className="flex-1" />
      <span className="xifra w-10 text-right">62%</span>
    </div>
  ),
});
