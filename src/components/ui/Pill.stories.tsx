import preview from "../../../.storybook/preview";
import { Spec, Specs } from "./docs/Specs";
import { Pill } from "./Pill";

const meta = preview.meta({
  title: "Components/Pill",
  component: Pill,
  parameters: { docs: { subtitle: "Used in the app: Summary, Menu, Orders, Customers, Kitchen, Ingredients, Sidebar." } },
  args: { children: "3 carnets complets", dashed: false },
  argTypes: { children: { control: "text" } },
});

export const Overview = meta.story({
  render: () => (
    <Specs>
      <Spec name="default" note="A status or attribute. Read-only: it is not a button and doesn’t take focus.">
        <Pill>3 carnets complets</Pill>
      </Spec>
      <Spec name="dashed" note="Something pending or optional (“sense foto”, “per revisar”).">
        <Pill dashed>Sense foto</Pill>
      </Spec>
      <Spec name="in a group" note="Several attributes of one thing, side by side.">
        <Pill>Tardor</Pill>
        <Pill>De la casa</Pill>
        <Pill dashed>Sense al·lèrgens</Pill>
      </Spec>
    </Specs>
  ),
});

/** A status or attribute. Read-only: it is not a button and doesn't take focus. */
export const Default = meta.story({ tags: ["!autodocs"] });

/** Dashed: something pending or optional ("sense foto", "per revisar"). */
export const Dashed = meta.story({
  tags: ["!autodocs"], args: { dashed: true, children: "Sense foto" } });

export const Group = meta.story({
  tags: ["!autodocs"],
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Pill>Tardor</Pill>
      <Pill>De la casa</Pill>
      <Pill dashed>Sense al·lèrgens</Pill>
    </div>
  ),
});
