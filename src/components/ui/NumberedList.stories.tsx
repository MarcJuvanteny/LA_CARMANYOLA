import preview from "../../../.storybook/preview";
import { Cell, Cells, Usage } from "./docs/Specs";
import { NumberedList } from "./NumberedList";

const meta = preview.meta({
  title: "Components/NumberedList",
  component: NumberedList,
  parameters: { docs: { subtitle: "Used in the app: Campaigns, Sales, Customers, Ingredients (the AI’s reasons)." } },
  args: {
    items: [
      "Dijous és la franja **més fluixa**: 23 comandes menys que la mitjana.",
      "**42 clients** amb carnet no han vingut en tres setmanes.",
      "El fricandó surt el doble quan fa fred, i dijous baixa a 9 graus.",
    ],
  },
  decorators: [(Story) => <div className="max-w-lg">{Story()}</div>],
});

/** The "why" behind an AI proposal. `**bold**` marks the key figure; no HTML is accepted. */
export const Overview = meta.story({
  decorators: [(Story) => <div className="w-full">{Story()}</div>],
  render: () => (
    <Cells min={320}>
      <Cell name="several reasons">
        <NumberedList
          items={[
            "Dijous és la franja **més fluixa**: 23 comandes menys que la mitjana.",
            "**42 clients** amb carnet no han vingut en tres setmanes.",
            "El fricandó surt el doble quan fa fred, i dijous baixa a 9 graus.",
          ]}
        />
      </Cell>
      <Cell name="a single reason">
        <NumberedList items={["Només hi ha **un** motiu."]} />
      </Cell>
    </Cells>
  ),
});

/** The "why" behind an AI proposal. `**bold**` marks the key figure; no HTML is accepted. */
/** When to use it, and what to avoid. */
export const WhenToUse = meta.story({
  parameters: { layout: "padded" },
  render: () => (
    <Usage
      dos={[
        "Use it for the AI’s reasons, in the order it gave them.",
        "Keep each item to a sentence.",
      ]}
      donts={[
        "Long paragraphs in an item.",
        "Numbering things that have no order: use a plain list.",
      ]}
    />
  ),
});

export const Default = meta.story({ tags: ["!autodocs"] });
export const Single = meta.story({
  tags: ["!autodocs"], args: { items: ["Només hi ha **un** motiu."] } });
