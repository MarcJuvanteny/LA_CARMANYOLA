import { Usage } from "./docs/Specs";
import { useEffect, useState } from "react";
import { fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./Button";
import { Dialog, type DialogProps } from "./Dialog";
import { Field, Input, Select } from "./Field";
import { Pill } from "./Pill";

/** Dialog is controlled: the stories hold `open` in state and open it from a button, as the app does. */
function Stateful(args: DialogProps) {
  const [open, setOpen] = useState(args.open);
  useEffect(() => setOpen(args.open), [args.open]);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Obre la fitxa</Button>
      <Dialog
        {...args}
        open={open}
        onClose={() => {
          setOpen(false);
          args.onClose();
        }}
      />
    </>
  );
}

const meta = preview.meta({
  title: "Components/Dialog",
  component: Dialog,
  parameters: {
    docs: {
      subtitle: "Used in the app: Dish editor (Menu), Customer card (Customers).",
      description: { component: "`actions` go in the header, before the close button: the customer card shows the completed loyalty cards there (`<Pill>3 complets</Pill>`). `open` is controlled by the caller." },
      // Each story in its own frame, so an open modal doesn't cover the docs page.
      story: { inline: false, iframeHeight: "420px" },
    },
  },
  args: {
    open: true,
    title: "Fricandó amb bolets",
    closeLabel: "Tanca",
    onClose: fn(),
    children: <p>Vedella estofada a foc lent amb moixernons i una picada d’ametlla.</p>,
  },
  argTypes: { title: { control: "text" }, children: { control: false }, actions: { control: false } },
  render: (args) => <Stateful {...args} />,
});

/** Opens over the page: focus moves inside, the page behind is inert, Esc / × / a click outside close it and focus returns to the button. */
/** When to use which, and what to avoid. */
export const WhenToUse = meta.story({
  render: () => (
    <Usage
      dos={[
        "Use a dialog for a short task the person must finish or cancel (edit a dish).",
        "Put the title in the header and the main action at the bottom, as the other screens do.",
        "Make sure Escape and the close button both work.",
      ]}
      donts={[
        "Opening a dialog from inside another dialog.",
        "Long reading or big tables: give them their own page.",
        "A dialog for a message that needs no decision: use text on the page.",
      ]}
    />
  ),
});

export const Default = meta.story({});

/** The dish editor: form fields inside, and the header stays visible while the content scrolls. */
export const DishEditor = meta.story({
  args: {
    children: (
      <div className="space-y-4">
        <Field label="Nom" id="d-nom" note="El nom del plat sempre es mostra en català.">
          <Input defaultValue="Fricandó amb bolets" className="font-medium" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Preu" id="d-preu">
            <Input defaultValue="12,50" inputMode="decimal" className="tabular-nums" />
          </Field>
          <Field label="Temporada" id="d-temporada">
            <Select defaultValue="tardor">
              <option value="tardor">Tardor</option>
              <option value="hivern">Hivern</option>
            </Select>
          </Field>
        </div>
        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <Button variant="ghost">Arxiva</Button>
          <Button>Fet</Button>
        </div>
      </div>
    ),
  },
});

/** `actions` go in the header, before the close button: the customer card shows the completed loyalty cards there. */
export const WithHeaderActions = meta.story({
  tags: ["!autodocs"],
  args: { title: "Marta Puig", actions: <Pill>3 complets</Pill>, children: <p>Client des de març · 41 comandes · última fa 4 dies.</p> },
});

/** Starts closed: the trigger button opens it. */
export const Closed = meta.story({
  tags: ["!autodocs"], args: { open: false } });
