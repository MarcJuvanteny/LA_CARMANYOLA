import preview from "../../../.storybook/preview";
import { Cell, Cells, Usage } from "./docs/Specs";
import { Badge } from "./Badge";

const meta = preview.meta({
  title: "Components/Badge",
  component: Badge,
  parameters: { docs: { subtitle: "Used in the app: Sidebar (AI proposals still to review)." } },
  args: { children: "3" },
  argTypes: { children: { control: "text" } },
});

export const Overview = meta.story({
  render: () => (
    <Cells min={180}>
      <Cell name="one digit" note="A small counter.">
        <span className="inline-flex"><Badge>3</Badge></span>
      </Cell>
      <Cell name="two digits" note="Keeps the pill shape.">
        <span className="inline-flex"><Badge>12</Badge></span>
      </Cell>
      <Cell name="in navigation" note="The number is visual; the hidden text says what it counts.">
        <a href="#ia" className="inline-flex min-h-11 items-center gap-2 rounded-pill px-3 text-text hover:bg-surface-muted">
          Vendes
          <Badge>
            3<span className="sr-only"> propostes per revisar</span>
          </Badge>
        </a>
      </Cell>
    </Cells>
  ),
});

/** A small counter. */
/** When to use it, and what to avoid. */
export const WhenToUse = meta.story({
  parameters: { layout: "padded" },
  render: () => (
    <Usage
      dos={[
        "A count of things waiting for the person (AI proposals to review).",
        "Keep it to a number; two digits at most.",
      ]}
      donts={[
        "Text inside a badge: use a Pill.",
        "A badge for information that is not waiting for action.",
      ]}
    />
  ),
});

export const Default = meta.story({ tags: ["!autodocs"] });

/** Two-digit counts keep the pill shape. */
export const TwoDigits = meta.story({
  tags: ["!autodocs"], args: { children: "12" } });

/** As in the sidebar: the number is visual, the hidden text says what it counts. */
export const InNavigation = meta.story({
  tags: ["!autodocs"],
  render: (args) => (
    <a href="#ia" className="inline-flex min-h-11 items-center gap-2 rounded-pill px-3 text-text hover:bg-surface-muted">
      Vendes
      <Badge {...args}>
        3<span className="sr-only"> propostes per revisar</span>
      </Badge>
    </a>
  ),
});
