import { expect, fn, userEvent } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Spec, Specs, Usage } from "./docs/Specs";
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

/** Every variant and state, with when to use it. */
export const Overview = meta.story({
  render: () => (
    <Specs>
      <Spec name="primary" note="The one main action of a view: save, send, create. Maroon with butter-yellow text.">
        <Button>Desa els canvis</Button>
      </Spec>
      <Spec name="outline" note="Secondary actions next to a primary one, or on their own when the action is not the point of the page.">
        <Button variant="outline">Cancel·la</Button>
      </Spec>
      <Spec name="ghost" note="Low-emphasis actions and toggles. It accepts aria-pressed / aria-expanded.">
        <Button variant="ghost">Edita la proposta</Button>
      </Spec>
      <Spec name="loading" note="While a server action runs: disabled and aria-busy. The caller swaps the label.">
        <Button loading>Desant…</Button>
      </Spec>
      <Spec name="disabled" note="When the action isn’t possible yet (no customers to notify). Prefer explaining why next to it.">
        <Button disabled>Activa l’avís</Button>
      </Spec>
      <Spec name="ButtonLink" note="Same look, but it navigates (a Next.js Link). Use it instead of a Button with router.push.">
        <ButtonLink href="/panel/campanyes">Veure les campanyes</ButtonLink>
        <ButtonLink href="/panel/carta#que-queda" variant="outline">
          Obre el Què Queda
        </ButtonLink>
      </Spec>
    </Specs>
  ),
});

/** When to use which, and what to avoid. */
export const WhenToUse = meta.story({
  render: () => (
    <Usage
      dos={[
        "One primary button per view, with a label that says what happens: “Desa”, “Envia la campanya”.",
        "Outline for the secondary action next to it (“Cancel·la”).",
        "Use ButtonLink when the action is navigation.",
        "Keep the button visible while it loads (loading) so the layout doesn’t jump.",
      ]}
      donts={[
        "Two primary buttons side by side: the eye has nowhere to go.",
        "Vague labels: “D’acord”, “Envia”, “Acceptar”.",
        "A disabled button with no explanation of what is missing.",
        "A Button that calls router.push: it is a link and should be a ButtonLink.",
      ]}
    />
  ),
});

/** The one main action of a view: save, send, create. Maroon with butter-yellow text. */
export const Primary = meta.story({ tags: ["!autodocs"] });

/** Secondary actions next to a primary one, or on their own when the action is not the point of the page. */
export const Outline = meta.story({
  tags: ["!autodocs"], args: { variant: "outline", children: "Cancel·la" } });

/** Low-emphasis actions and toggles (it accepts `aria-pressed` / `aria-expanded`). */
export const Ghost = meta.story({
  tags: ["!autodocs"], args: { variant: "ghost", children: "Edita la proposta" } });

/** While a server action runs: the button is disabled and `aria-busy`. The caller swaps the label. */
export const Loading = meta.story({
  tags: ["!autodocs"], args: { loading: true, children: "Desant…" } });

/** When the action isn't possible yet (e.g. no customers to notify). Prefer explaining why next to it. */
export const Disabled = meta.story({
  tags: ["!autodocs"], args: { disabled: true, children: "Activa l’avís" } });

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
  tags: ["!autodocs"],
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
  tags: ["!autodocs"],
  render: () => (
    <div className="flex flex-wrap gap-2">
      <ButtonLink href="/panel/campanyes">Veure les campanyes</ButtonLink>
      <ButtonLink href="/panel/carta#que-queda" variant="outline">
        Obre el Què Queda
      </ButtonLink>
    </div>
  ),
});
