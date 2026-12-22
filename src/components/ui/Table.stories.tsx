import { Usage } from "./docs/Specs";
import preview from "../../../.storybook/preview";
import { Card, CardTitle } from "./Card";
import { TableWrap, td, th } from "./Table";

const meta = preview.meta({
  title: "Components/Table",
  component: TableWrap,
  parameters: { docs: { subtitle: "Used in the app: Sales, Customers, Ingredients, Kitchen." } },
});

const rows = [
  ["Fricandó amb bolets", "De la casa", "112", "1.400 €"],
  ["Canelons de rostit", "De la casa", "98", "1.176 €"],
  ["Escalivada", "Per acompanyar", "64", "320 €"],
];

/** `TableWrap` lets a wide table scroll sideways on mobile, edge to edge inside the Card. Cells use the `th` / `td` classes. */
/** When to use it, and what to avoid. */
export const WhenToUse = meta.story({
  parameters: { layout: "padded" },
  render: () => (
    <Usage
      dos={[
        "Use for lists with several columns to compare (sales, ingredients).",
        "Wrap it in TableWrap so it scrolls on small screens.",
      ]}
      donts={[
        "A table for one or two columns: use a list.",
        "Hiding the column headers.",
      ]}
    />
  ),
});

export const Default = meta.story({
  render: () => (
    <Card className="max-w-xl">
      <CardTitle>Plats més venuts</CardTitle>
      <TableWrap>
        <table className="mt-4 w-full min-w-[480px] text-sm">
          <thead>
            <tr>
              <th scope="col" className={th}>Plat</th>
              <th scope="col" className={th}>Secció</th>
              <th scope="col" className={`${th} text-right`}>Racions</th>
              <th scope="col" className={`${th} text-right`}>Ingressos</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([plat, seccio, n, euros]) => (
              <tr key={plat}>
                <td className={td}>{plat}</td>
                <td className={`${td} text-text`}>{seccio}</td>
                <td className={`${td} xifra text-right`}>{n}</td>
                <td className={`${td} xifra text-right`}>{euros}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrap>
    </Card>
  ),
});
