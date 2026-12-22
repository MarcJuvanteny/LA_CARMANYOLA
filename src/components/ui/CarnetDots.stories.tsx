import preview from "../../../.storybook/preview";
import { Cell, Cells, Usage } from "./docs/Specs";
import { CarnetDots } from "./CarnetDots";

const meta = preview.meta({
  title: "Components/CarnetDots",
  component: CarnetDots,
  parameters: { docs: { subtitle: "Used in the app: Customers (each customer’s loyalty card)." } },
  args: { filled: 5, total: 8, label: "5 de 8 paraules" },
  argTypes: { filled: { control: { type: "range", min: 0, max: 8, step: 1 } } },
});

/** The loyalty card ("carnet") collects 8 words. Screen readers get the label, not 8 dots. */
export const Overview = meta.story({
  render: () => (
    <Cells min={180}>
      <Cell name="empty">
        <CarnetDots filled={0} total={8} label="Cap paraula encara" />
      </Cell>
      <Cell name="5 of 8">
        <CarnetDots filled={5} total={8} label="5 de 8 paraules" />
      </Cell>
      <Cell name="complete" note="Eight words earn a free dessert.">
        <CarnetDots filled={8} total={8} label="Carnet complet" />
      </Cell>
    </Cells>
  ),
});

/** The loyalty card ("carnet") collects 8 words. Screen readers get the label, not 8 dots. */
/** When to use it, and what to avoid. */
export const WhenToUse = meta.story({
  parameters: { layout: "padded" },
  render: () => (
    <Usage
      dos={[
        "Show one customer’s loyalty card at a glance.",
        "Pair it with the number (“3 de 8”) for screen readers and for clarity.",
      ]}
      donts={[
        "Use it as a general progress bar: that is a Meter.",
        "Change the number of dots between customers on one screen.",
      ]}
    />
  ),
});

export const Default = meta.story({ tags: ["!autodocs"] });
export const Empty = meta.story({
  tags: ["!autodocs"], args: { filled: 0, label: "Cap paraula encara" } });
export const Complete = meta.story({
  tags: ["!autodocs"], args: { filled: 8, label: "Carnet complet" } });
