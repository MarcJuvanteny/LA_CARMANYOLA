import preview from "../../../.storybook/preview";
import { Badge } from "./Badge";

const meta = preview.meta({
  title: "Components/Badge",
  component: Badge,
  parameters: { docs: { subtitle: "Used in the app: Sidebar (AI proposals still to review)." } },
  args: { children: "3" },
  argTypes: { children: { control: "text" } },
});

/** A small counter. */
export const Default = meta.story({});

/** Two-digit counts keep the pill shape. */
export const TwoDigits = meta.story({ args: { children: "12" } });

/** As in the sidebar: the number is visual, the hidden text says what it counts. */
export const InNavigation = meta.story({
  render: (args) => (
    <a href="#ia" className="inline-flex min-h-11 items-center gap-2 rounded-pill px-3 text-text hover:bg-surface-muted">
      Vendes
      <Badge {...args}>
        3<span className="sr-only"> propostes per revisar</span>
      </Badge>
    </a>
  ),
});
