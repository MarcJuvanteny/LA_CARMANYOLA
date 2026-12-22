import { useState } from "react";
import preview from "../../../.storybook/preview";
import { Cell, Cells, Usage } from "./docs/Specs";
import { llegeixPreu, type ErrorPreu } from "@/lib/data/carta";
import { Field, Input, Select, Textarea } from "./Field";

const meta = preview.meta({
  title: "Components/Field",
  component: Field,
  subcomponents: { Input, Select, Textarea },
  parameters: { docs: { subtitle: "Used in the app: Dish editor (name, price, season, section, description, nutrition) and the new-dish form." } },
  args: { label: "Nom", id: "nom", note: undefined, error: undefined, children: null },
  argTypes: { note: { control: "text" }, error: { control: "text" }, children: { control: false } },
  decorators: [(Story) => <div className="max-w-sm">{Story()}</div>],
  render: (args) => (
    <Field {...args}>
      <Input defaultValue="Fricandó amb bolets" className="font-medium" />
    </Field>
  ),
});

/** Every kind of field, with its states. */
export const Overview = meta.story({
  decorators: [(Story) => <div className="w-full">{Story()}</div>],
  render: () => (
    <Cells min={280}>
      <Cell name="Field + Input" note="The label is linked to the control by itself.">
        <Field label="Nom" id="o-nom">
          <Input defaultValue="Fricandó amb bolets" className="font-medium" />
        </Field>
      </Cell>
      <Cell name="note" note="Read by screen readers together with the field.">
        <Field label="Nom" id="o-nota" note="El nom del plat sempre es mostra en català.">
          <Input defaultValue="Fricandó amb bolets" className="font-medium" />
        </Field>
      </Cell>
      <Cell name="error" note="aria-invalid, maroon border, message announced (role=alert).">
        <Field label="Preu" id="o-preu" error="Aquest preu no és vàlid. Escriu-lo així: 12,50.">
          <Input defaultValue="12,5a" inputMode="decimal" className="tabular-nums" />
        </Field>
      </Cell>
      <Cell name="Select" note="Native select, so phones show their own picker.">
        <Field label="Temporada" id="o-temporada">
          <Select defaultValue="tardor">
            <option value="tot l'any">Tot l’any</option>
            <option value="tardor">Tardor</option>
            <option value="hivern">Hivern</option>
          </Select>
        </Field>
      </Cell>
      <Cell name="Textarea">
        <Field label="Descripció" id="o-descripcio">
          <Textarea rows={3} defaultValue="Vedella estofada a foc lent amb moixernons i una picada d’ametlla." />
        </Field>
      </Cell>
      <Cell name="disabled" note="Say why in a note.">
        <Field label="Secció" id="o-seccio" note="Els plats arxivats no es poden moure de secció.">
          <Select disabled defaultValue="casa">
            <option value="casa">De la casa</option>
          </Select>
        </Field>
      </Cell>
    </Cells>
  ),
});

/** Label and text input. The label is linked to the control; the Input picks up the Field's id by itself. */
/** When to use which, and what to avoid. */
export const WhenToUse = meta.story({
  render: () => (
    <Usage
      dos={[
        "Always give the field a visible label; the placeholder is only an example.",
        "Show the error after the person leaves the field, in plain words: “Escriu un preu, com 8,50”.",
        "Use the note for what is expected (format, units) before they make a mistake.",
      ]}
      donts={[
        "Placeholder as the only label: it disappears when typing and screen readers may skip it.",
        "Red border with no message: colour alone doesn’t say what is wrong.",
        "Validating on every keystroke: the error appears before they finish typing.",
      ]}
    />
  ),
});

export const Default = meta.story({ tags: ["!autodocs"] });

/** A note under the control, read by screen readers together with the field. */
export const WithNote = meta.story({
  tags: ["!autodocs"], args: { note: "El nom del plat sempre es mostra en català." } });

/** Error: the control is `aria-invalid`, the border stays maroon and the message is announced (`role="alert"`). */
export const WithError = meta.story({
  tags: ["!autodocs"],
  args: { label: "Preu", id: "preu", error: "Aquest preu no és vàlid. Escriu-lo així: 12,50." },
  render: (args) => (
    <Field {...args}>
      <Input defaultValue="12,5a" inputMode="decimal" className="tabular-nums" />
    </Field>
  ),
});

/** Native select, so phones show their own picker. */
export const WithSelect = meta.story({
  tags: ["!autodocs"],
  args: { label: "Temporada", id: "temporada" },
  render: (args) => (
    <Field {...args}>
      <Select defaultValue="tardor">
        <option value="tot l'any">Tot l’any</option>
        <option value="tardor">Tardor</option>
        <option value="hivern">Hivern</option>
      </Select>
    </Field>
  ),
});

export const WithTextarea = meta.story({
  tags: ["!autodocs"],
  args: { label: "Descripció", id: "descripcio" },
  render: (args) => (
    <Field {...args}>
      <Textarea rows={3} defaultValue="Vedella estofada a foc lent amb moixernons i una picada d’ametlla." />
    </Field>
  ),
});

export const Disabled = meta.story({
  tags: ["!autodocs"],
  args: { label: "Secció", id: "seccio-off", note: "Els plats arxivats no es poden moure de secció." },
  render: (args) => (
    <Field {...args}>
      <Select disabled defaultValue="casa">
        <option value="casa">De la casa</option>
      </Select>
    </Field>
  ),
});

const missatges: Record<ErrorPreu, string> = {
  buit: "Escriu el preu, per exemple 12,50.",
  format: "Aquest preu no és vàlid. Escriu-lo així: 12,50.",
  maxim: "El preu màxim és 1.000 €.",
};

/**
 * The real price rule from the dish editor (`llegeixPreu`): try leaving it empty, typing "12,5a" or "2000".
 * The error appears when you leave the field and disappears as soon as the value is valid.
 */
export const PriceValidation = meta.story({
  args: { label: "Preu", id: "preu-viu" },
  render: function Render(args) {
    const [text, setText] = useState("12,50");
    const [error, setError] = useState<ErrorPreu | null>(null);
    const r = llegeixPreu(text);
    return (
      <div className="space-y-3">
        <Field {...args} error={error ? missatges[error] : undefined}>
          <div className="relative">
            <Input
              inputMode="decimal"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if ("centims" in llegeixPreu(e.target.value)) setError(null);
              }}
              onBlur={() => {
                const res = llegeixPreu(text);
                setError("error" in res ? res.error : null);
              }}
              className="pr-8 tabular-nums"
            />
            <span aria-hidden className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-text">
              €
            </span>
          </div>
        </Field>
        <p className="text-hint text-text">
          Es desaria: <span className="xifra">{"centims" in r ? `${r.centims} cèntims` : "res (es manté l’anterior)"}</span>
        </p>
      </div>
    );
  },
});
