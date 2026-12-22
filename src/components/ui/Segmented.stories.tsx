import { useEffect, useState } from "react";
import { fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Cell, Cells, Usage } from "./docs/Specs";
import { Segmented, type SegmentedProps } from "./Segmented";

const SegmentedString = Segmented<string>;

/** Segmented is controlled; the stories keep the selected value in state so it can be clicked. */
function Stateful(args: SegmentedProps<string>) {
  const [value, setValue] = useState(args.value);
  useEffect(() => setValue(args.value), [args.value]);
  return (
    <SegmentedString
      {...args}
      value={value}
      onChange={(v) => {
        setValue(v);
        args.onChange(v);
      }}
    />
  );
}

const meta = preview.meta({
  title: "Components/Segmented",
  component: SegmentedString,
  parameters: { docs: { subtitle: "Used in the app: Sales (period), Customers, Brand voice, Dish editor (description language)." } },
  args: {
    label: "Període",
    value: "setmana",
    onChange: fn(),
    options: [
      { value: "dia", label: "Dia" },
      { value: "setmana", label: "Setmana" },
      { value: "mes", label: "Mes" },
    ],
  },
  argTypes: { value: { control: "inline-radio", options: ["dia", "setmana", "mes"] } },
  render: (args) => <Stateful {...args} />,
});

export const Overview = meta.story({
  decorators: [(Story) => <div className="w-full">{Story()}</div>],
  render: () => (
    <Cells min={320}>
      <Cell name="period" note="Switch the period of a chart. The selected option is dark.">
        <Stateful
          label="Període"
          value="setmana"
          onChange={() => {}}
          options={[
            { value: "dia", label: "Dia" },
            { value: "setmana", label: "Setmana" },
            { value: "mes", label: "Mes" },
          ]}
        />
      </Cell>
      <Cell name="with counts" note="List filters that show how many items each one has.">
        <Stateful
          label="Filtre de clients"
          value="tots"
          onChange={() => {}}
          options={[
            { value: "tots", label: "Tots", count: 312 },
            { value: "carnet", label: "Amb carnet", count: 148 },
            { value: "perduts", label: "Fa temps que no venen", count: 42 },
          ]}
        />
      </Cell>
      <Cell name="short codes" note="The language switch above a dish description.">
        <Stateful
          label="Idioma de la descripció"
          value="ca"
          onChange={() => {}}
          options={[
            { value: "ca", label: "CA" },
            { value: "es", label: "ES" },
            { value: "en", label: "EN" },
          ]}
        />
      </Cell>
      <Cell name="overflow" note="When there isn’t room (mobile), it scrolls sideways instead of wrapping.">
        <div className="max-w-[260px]">
          <Stateful
            label="Filtre de clients"
            value="tots"
            onChange={() => {}}
            options={[
              { value: "tots", label: "Tots", count: 312 },
              { value: "carnet", label: "Amb carnet", count: 148 },
              { value: "perduts", label: "Fa temps que no venen", count: 42 },
            ]}
          />
        </div>
      </Cell>
    </Cells>
  ),
});

/** Switch the period of a chart. The selected option is dark; the others are plain text. */
/** When to use it, and what to avoid. */
export const WhenToUse = meta.story({
  parameters: { layout: "padded" },
  render: () => (
    <Usage
      dos={[
        "Switch between 2–5 views of the same data (period, language).",
        "Give the group a label (aria-label).",
      ]}
      donts={[
        "Using it to submit or navigate: use a Button or ButtonLink.",
        "More than five options: use a Select.",
      ]}
    />
  ),
});

export const Period = meta.story({ tags: ["!autodocs"] });

/** With counters: list filters that show how many items each one has. */
export const WithCounts = meta.story({
  tags: ["!autodocs"],
  args: {
    label: "Filtre de clients",
    value: "tots",
    options: [
      { value: "tots", label: "Tots", count: 312 },
      { value: "carnet", label: "Amb carnet", count: 148 },
      { value: "perduts", label: "Fa temps que no venen", count: 42 },
    ],
  },
  argTypes: { value: { control: "inline-radio", options: ["tots", "carnet", "perduts"] } },
});

/** Short codes, as the language switch above a dish description. */
export const Language = meta.story({
  tags: ["!autodocs"],
  args: {
    label: "Idioma de la descripció",
    value: "ca",
    options: [
      { value: "ca", label: "CA" },
      { value: "es", label: "ES" },
      { value: "en", label: "EN" },
    ],
  },
  argTypes: { value: { control: "inline-radio", options: ["ca", "es", "en"] } },
});

/** When there isn't room (mobile), it scrolls sideways instead of wrapping. */
export const Overflow = meta.story({
  tags: ["!autodocs"],
  args: { ...WithCounts.input.args },
  argTypes: { value: { control: "inline-radio", options: ["tots", "carnet", "perduts"] } },
  render: (args) => (
    <div className="max-w-[260px]">
      <Stateful {...args} />
    </div>
  ),
});
