import preview from "../../../../.storybook/preview";
import { AiCard, AiEyebrow, Card, CardTitle } from "../Card";
import { Button } from "../Button";
import { Meter } from "../Meter";
import { PageHeader } from "../PageHeader";
import { Pill } from "../Pill";
import { StatCard } from "../StatCard";

const meta = preview.meta({
  title: "Screens/Summary",
  parameters: {
    layout: "fullscreen",
    docs: { subtitle: "The library working together: the top of the owner’s Summary page, with sample data." },
  },
});

/** Page header, four stat cards and the AI proposals card, composed only from library components. */
export const Summary = meta.story({
  render: () => (
    <div className="panell bg-paper p-6 text-tinta">
      <PageHeader title="Resum" subtitle="Dimarts, comparat amb el dimarts anterior." actions={<Button variant="outline">Veure vendes</Button>} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Ingressos" value="412 €" note="+8% vs dimarts" />
        <StatCard label="Comandes" value="38" note="3 més que dimarts" />
        <StatCard label="Tiquet mitjà" value="10,84 €" note="+0,40 €" />
        <StatCard label="Amb dinar" value="71%" note="27 comandes" />
      </div>
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_340px]">
        <AiCard>
          <AiEyebrow>Proposta de la IA</AiEyebrow>
          <h2 className="mt-3 text-[1.6rem]">2 propostes per revisar</h2>
          <p className="mt-2">Res surt sense que tu ho aprovis.</p>
          <div className="mt-4 flex gap-2">
            <Button>Revisa-les</Button>
            <Pill>Campanya</Pill>
          </div>
        </AiCard>
        <Card>
          <CardTitle>Carnet de fidelitat</CardTitle>
          <p className="mt-2 text-hint text-text/70">Clients a punt de completar-lo.</p>
          <Meter value={0.6} label="60% dels carnets" className="mt-3" />
        </Card>
      </div>
    </div>
  ),
});
