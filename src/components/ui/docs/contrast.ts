/**
 * WCAG 2.x contrast for the text/background pairs the app relies on, computed from the token values.
 * Pure (takes the parsed tokens), so the docs pages and the tests use the same numbers.
 */
import { aliasOf, type Token } from "./tokens";

export type Rgb = [number, number, number];

const hex = (h: string): Rgb => {
  const v = h.replace("#", "");
  const f = v.length === 3 ? v.split("").map((c) => c + c).join("") : v;
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)) as Rgb;
};
/** `fg` at `alpha` opacity over `bg`. */
export const mix = (fg: Rgb, bg: Rgb, alpha: number): Rgb => fg.map((c, i) => Math.round(c * alpha + bg[i] * (1 - alpha))) as Rgb;
const luminance = (rgb: Rgb) => {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: Rgb, b: Rgb) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
export const css = (c: Rgb) => `rgb(${c.join(" ")})`;

export interface ContrastPair {
  fg: Rgb;
  bg: Rgb;
  fgName: string;
  bgName: string;
  use: string;
  ratio: number;
  /** AAA at 7:1, AA at 4.5:1 (body text), otherwise none. */
  level: "AAA" | "AA" | "—";
}

export function contrastPairs(tokens: Token[]): ContrastPair[] {
  const byName = new Map(tokens.map((t) => [t.name, t]));
  const resolve = (value: string): string => {
    const alias = aliasOf(value);
    return alias ? resolve(byName.get(alias)?.value ?? value) : value;
  };
  const c = (token: string) => hex(resolve(byName.get(`--color-${token}`)?.value ?? "#000"));
  const white: Rgb = [255, 255, 255];
  const defs: [Rgb, Rgb, string, string, string][] = [
    [c("tinta"), c("paper"), "tinta", "paper", "Body text"],
    [c("tinta"), white, "tinta", "white", "Text inside cards"],
    [mix(c("tinta"), c("paper"), 0.8), c("paper"), "tinta/80", "paper", "Hints and captions"],
    [c("groc"), c("granat"), "groc", "granat", "Primary button"],
    [c("granat"), c("groc"), "granat", "groc", "Badge, AI marker"],
    [c("granat"), c("paper"), "granat", "paper", "Links, error text"],
    [mix(c("granat"), c("paper"), 0.85), c("paper"), "granat/85", "paper", "Link hover"],
    [c("granat"), mix(c("granat"), white, 0.1), "granat", "granat/10", "Error message box"],
    [white, mix(c("granat"), white, 0.75), "white", "granat/75", "Heatmap figures"],
    [white, c("tinta"), "white", "tinta", "Selected segment"],
  ];
  return defs.map(([fg, bg, fgName, bgName, use]) => {
    const ratio = contrast(fg, bg);
    return { fg, bg, fgName, bgName, use, ratio, level: ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "—" };
  });
}
