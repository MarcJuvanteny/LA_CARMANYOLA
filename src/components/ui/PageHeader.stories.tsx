import preview from "../../../.storybook/preview";
import { Cell, Cells, Usage } from "./docs/Specs";
import { Button } from "./Button";
import { PageHeader } from "./PageHeader";

const meta = preview.meta({
  title: "Components/PageHeader",
  component: PageHeader,
  parameters: { layout: "fullscreen", docs: { subtitle: "Used in the app: the top of every panel page (9 pages)." } },
  args: { title: "Vendes", subtitle: "Les últimes 8 setmanes, de dilluns a divendres." },
});

export const Overview = meta.story({
  parameters: { layout: "padded" },
  decorators: [(Story) => <div className="w-full">{Story()}</div>],
  render: () => (
    <Cells min={420}>
      <Cell name="title + subtitle" note="The title is the page’s only h1.">
        <PageHeader title="Vendes" subtitle="Les últimes 8 setmanes, de dilluns a divendres." />
      </Cell>
      <Cell name="with actions" note="Right-aligned on desktop, under the title on mobile.">
        <PageHeader
          title="Carta"
          subtitle="14 de 18 plats a la venda"
          actions={
            <>
              <Button variant="outline">Plats arxivats</Button>
              <Button>Afegeix un plat</Button>
            </>
          }
        />
      </Cell>
      <Cell name="title only">
        <PageHeader title="Cuina" />
      </Cell>
    </Cells>
  ),
});

/** Title and subtitle. The title is the page's only `h1`. */
/** When to use it, and what to avoid. */
export const WhenToUse = meta.story({
  parameters: { layout: "padded" },
  render: () => (
    <Usage
      dos={[
        "One per page: its title is the page’s only h1.",
        "Put the main action on the right (Button) and the secondary one next to it (outline).",
      ]}
      donts={[
        "Two PageHeaders on one page.",
        "More than two actions in the header: move the rest into the page.",
      ]}
    />
  ),
});

export const Default = meta.story({ tags: ["!autodocs"] });

/** With actions: right-aligned on desktop, under the title on mobile. */
export const WithActions = meta.story({
  tags: ["!autodocs"],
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

export const TitleOnly = meta.story({
  tags: ["!autodocs"], args: { title: "Cuina", subtitle: undefined } });
