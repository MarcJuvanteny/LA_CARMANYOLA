import preview from "../../../.storybook/preview";
import { Pill } from "./Pill";

const meta = preview.meta({
  title: "Components/Pill",
  component: Pill,
  parameters: { docs: { subtitle: "Used in the app: Summary, Menu, Orders, Customers, Kitchen, Ingredients, Sidebar." } },
  args: { children: "3 carnets complets", dashed: false },
  argTypes: { children: { control: "text" } },
});

/** A status or attribute. Read-only: it is not a button and doesn't take focus. */
export const Default = meta.story({});

/** Dashed: something pending or optional ("sense foto", "per revisar"). */
export const Dashed = meta.story({ args: { dashed: true, children: "Sense foto" } });

export const Group = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Pill>Tardor</Pill>
      <Pill>De la casa</Pill>
      <Pill dashed>Sense al·lèrgens</Pill>
    </div>
  ),
});
