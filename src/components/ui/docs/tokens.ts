/**
 * Reads src/styles/tokens.css (the single source of truth) so the docs never copy a value by hand.
 * Every `--name: value; /* note *\/` line inside @theme becomes a Token; section comments
 * (`/* ---------- Colour · brand palette (9) ---------- *\/`) become its group.
 */
import source from "../../../styles/tokens.css?raw";

export interface Token {
  /** CSS custom property, e.g. `--color-granat`. */
  name: string;
  /** Value as written in the file, e.g. `#77160e` or `var(--color-granat)`. */
  value: string;
  /** The inline comment after the value, if any. */
  note?: string;
  /** Section heading the token sits under. */
  group: string;
  /** For --text-* sizes: the paired `--text-*--line-height`, if declared. */
  lineHeight?: string;
}

export function parseTokens(css: string): Token[] {
  const body = css.slice(css.indexOf("@theme"));
  const tokens: Token[] = [];
  let group = "";
  for (const line of body.split("\n")) {
    const section = line.match(/\/\*\s*-{3,}\s*(.+?)\s*-{3,}\s*\*\//);
    if (section) {
      group = section[1];
      continue;
    }
    const m = line.match(/^\s*(--[\w-]+):\s*(.+?);\s*(?:\/\*\s*(.*?)\s*\*\/)?\s*$/);
    if (!m) continue;
    const [, name, value, note] = m;
    const lh = name.match(/^(--text-[\w-]+?)--line-height$/);
    if (lh) {
      const parent = tokens.find((t) => t.name === lh[1]);
      if (parent) parent.lineHeight = value;
      continue;
    }
    tokens.push({ name, value, note, group });
  }
  return tokens;
}

export const tokens = parseTokens(source);

/** Tokens whose section heading starts with `group` (e.g. "Colour · brand"). */
export const inGroup = (group: string) => tokens.filter((t) => t.group.startsWith(group));

/** `--color-granat` → `granat` (the Tailwind utility suffix: bg-granat, text-granat…). */
export const shortName = (name: string, prefix: string) => name.replace(`--${prefix}-`, "");

/** `var(--color-granat)` → `--color-granat`, else undefined. */
export const aliasOf = (value: string) => value.match(/^var\((--[\w-]+)\)$/)?.[1];

/** `color-mix(in srgb, var(--color-tinta) 15%, transparent)` → `{ color: "--color-tinta", percent: 15 }`: an opacity tint of a palette colour. */
export const tintOf = (value: string) => {
  const m = value.match(/^color-mix\(in srgb, var\((--[\w-]+)\) (\d+)%, transparent\)$/);
  return m ? { color: m[1], percent: Number(m[2]) } : undefined;
};
