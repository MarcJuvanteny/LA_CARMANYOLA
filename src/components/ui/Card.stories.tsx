import preview from "../../../.storybook/preview";
import { AiCard, AiEyebrow, Card, CardTitle } from "./Card";
import { Button } from "./Button";
import { NumberedList } from "./NumberedList";

const meta = preview.meta({
  title: "Components/Card",
  component: Card,
  subcomponents: { AiCard, AiEyebrow, CardTitle },
  parameters: {
    docs: { subtitle: "Used in the app: every panel page (Summary, Menu, Orders, Campaigns, Sales, Customers, Ingredients, Brand voice, Kitchen). AiCard: Summary, Sales, Campaigns, Customers, Ingredients, Brand voice." },
  },
  args: { className: "max-w-md" },
});

/** The owner's own data: a plain white surface with a heading. */
export const Default = meta.story({
  render: (args) => (
    <Card {...args}>
      <CardTitle>Plats d’avui</CardTitle>
      <p className="mt-2 text-muted">14 plats a la venda · 3 de temporada.</p>
    </Card>
  ),
});

/** What the AI proposes: thin border plus the AI eyebrow. The owner approves or edits before anything happens. */
export const AiProposal = meta.story({
  render: (args) => (
    <AiCard {...args}>
      <AiEyebrow>Proposta de la IA</AiEyebrow>
      <CardTitle as="h3" className="mt-2">
        Campanya per dijous a la tarda
      </CardTitle>
      <NumberedList className="mt-4" items={["Dijous és la franja **més fluixa** de la setmana.", "42 clients amb carnet no han vingut en 3 setmanes."]} />
      <div className="mt-5 flex gap-2">
        <Button>Aprova</Button>
        <Button variant="ghost">Edita</Button>
      </div>
    </AiCard>
  ),
});

/** Use `CardTitle as="h3"` when cards sit under a section heading, so the outline stays correct. */
export const WithSectionHeading = meta.story({
  render: (args) => (
    <section>
      <h2 className="titol-seccio mb-3 text-[1.5rem]">Quan es ven</h2>
      <Card {...args}>
        <CardTitle as="h3">Comandes per franja</CardTitle>
        <p className="mt-2 text-muted">Les últimes 8 setmanes.</p>
      </Card>
    </section>
  ),
});
