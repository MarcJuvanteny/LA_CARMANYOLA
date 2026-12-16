import preview from "../../../.storybook/preview";
import { Button } from "./Button";
import { PageHeader } from "./PageHeader";

const meta = preview.meta({
  title: "Components/PageHeader",
  component: PageHeader,
  parameters: { layout: "fullscreen", docs: { subtitle: "Used in the app: the top of every panel page (9 pages)." } },
  args: { title: "Vendes", subtitle: "Les últimes 8 setmanes, de dilluns a divendres." },
});

/** Title and subtitle. The title is the page's only `h1`. */
export const Default = meta.story({});

/** With actions: right-aligned on desktop, under the title on mobile. */
export const WithActions = meta.story({
  args: {
    title: "Carta",
    subtitle: "14 de 18 plats a la venda",
    actions: (
      <>
        <Button variant="outline">Plats arxivats</Button>
        <Button>Afegeix un plat</Button>
      </>
    ),
  },
});

export const TitleOnly = meta.story({ args: { title: "Cuina", subtitle: undefined } });
