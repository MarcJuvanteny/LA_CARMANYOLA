import preview from "../../../.storybook/preview";
import { CarnetDots } from "./CarnetDots";

const meta = preview.meta({
  title: "Components/CarnetDots",
  component: CarnetDots,
  parameters: { docs: { subtitle: "Used in the app: Customers (each customer’s loyalty card)." } },
  args: { filled: 5, total: 8, label: "5 de 8 paraules" },
  argTypes: { filled: { control: { type: "range", min: 0, max: 8, step: 1 } } },
});

/** The loyalty card ("carnet") collects 8 words. Screen readers get the label, not 8 dots. */
export const Default = meta.story({});
export const Empty = meta.story({ args: { filled: 0, label: "Cap paraula encara" } });
export const Complete = meta.story({ args: { filled: 8, label: "Carnet complet" } });
