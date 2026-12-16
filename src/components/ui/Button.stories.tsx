import { expect, fn, userEvent } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button, ButtonLink } from "./Button";

const meta = preview.meta({
  title: "Components/Button",
  component: Button,
  parameters: {
    docs: { subtitle: "Used in the app: Login, Menu & dish editor, Què Queda, Orders, Campaigns, Sales, Brand voice, Kitchen, Ingredients." },
  },
  args: { children: "Desa els canvis", variant: "primary", loading: false, disabled: false, onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "outline", "ghost"] },
    children: { control: "text", description: "The label. Say what happens: “Desa”, “Envia la campanya”." },
  },
});

/** The one main action of a view: save, send, create. Maroon with butter-yellow text. */
export const Primary = meta.story({});

/** Secondary actions next to a primary one, or on their own when the action is not the point of the page. */
export const Outline = meta.story({ args: { variant: "outline", children: "Cancel·la" } });

/** Low-emphasis actions and toggles (it accepts `aria-pressed` / `aria-expanded`). */
export const Ghost = meta.story({ args: { variant: "ghost", children: "Edita la proposta" } });

/** While a server action runs: the button is disabled and `aria-busy`. The caller swaps the label. */
export const Loading = meta.story({ args: { loading: true, children: "Desant…" } });

/** When the action isn't possible yet (e.g. no customers to notify). Prefer explaining why next to it. */
export const Disabled = meta.story({ args: { disabled: true, children: "Activa l’avís" } });

/** Keyboard focus shows a 2px maroon outline with a 2px gap (the app-wide `:focus-visible` style). */
export const FocusVisible = meta.story({
  args: { children: "Desa els canvis" },
  play: async ({ canvas }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button")).toHaveFocus();
  },
});

/** All variants side by side, as they appear in a card footer. */
export const Variants = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button>Desa</Button>
      <Button variant="outline">Cancel·la</Button>
      <Button variant="ghost">Edita</Button>
      <Button loading>Desant…</Button>
    </div>
  ),
});

/** `ButtonLink`: same look, but it navigates (a Next.js `<Link>`). Use it instead of a Button with `router.push`. */
export const AsLink = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2">
      <ButtonLink href="/panel/campanyes">Veure les campanyes</ButtonLink>
      <ButtonLink href="/panel/carta#que-queda" variant="outline">
        Obre el Què Queda
      </ButtonLink>
    </div>
  ),
});
