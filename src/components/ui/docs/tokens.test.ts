import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { contrastPairs } from "./contrast";
import { aliasOf, parseTokens, tintOf } from "./tokens";

// Storybook imports the file with Vite's ?raw; Vitest stubs CSS imports, so the test reads it from disk.
const tokens = parseTokens(fs.readFileSync(new URL("../../../styles/tokens.css", import.meta.url), "utf8"));
const inGroup = (g: string) => tokens.filter((t) => t.group.startsWith(g));

describe("design tokens (src/styles/tokens.css)", () => {
  const palette = inGroup("Colour · brand palette");

  it("the brand palette has exactly 6 colours, all hex", () => {
    expect(palette.map((t) => t.name.replace("--color-", ""))).toEqual(["granat", "granat-clar", "groc", "paper", "tinta", "verd"]);
    for (const t of palette) expect(t.value).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("semantic colours only point at the palette, an opacity tint of it, or white: no 7th colour sneaks in", () => {
    const names = new Set(palette.map((t) => t.name));
    for (const t of inGroup("Colour · semantic")) {
      const alias = aliasOf(t.value);
      const tint = tintOf(t.value);
      const ok = alias ? names.has(alias) : tint ? names.has(tint.color) && tint.percent > 0 && tint.percent < 100 : t.value === "#fff";
      expect(ok, `${t.name}: ${t.value}`).toBe(true);
    }
  });

  it("reads an opacity tint", () => {
    expect(tintOf("color-mix(in srgb, var(--color-tinta) 15%, transparent)")).toEqual({ color: "--color-tinta", percent: 15 });
    expect(tintOf("var(--color-tinta)")).toBeUndefined();
  });

  it("text sizes keep their paired line-height", () => {
    expect(tokens.find((t) => t.name === "--text-kpi")?.lineHeight).toBe("1");
    expect(tokens.find((t) => t.name === "--text-caption")?.lineHeight).toBeUndefined();
  });

  it("every text/background pair the app relies on passes WCAG AA (4.5:1)", () => {
    const pairs = contrastPairs(tokens);
    expect(pairs.length).toBeGreaterThan(0);
    for (const p of pairs) expect(p.ratio, `${p.fgName} on ${p.bgName}`).toBeGreaterThanOrEqual(4.5);
  });
});
