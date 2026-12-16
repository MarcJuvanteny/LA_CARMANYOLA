import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { aliasOf, parseTokens } from "./tokens";

// Storybook imports the file with Vite's ?raw; Vitest stubs CSS imports, so the test reads it from disk.
const tokens = parseTokens(fs.readFileSync(new URL("../../../styles/tokens.css", import.meta.url), "utf8"));
const inGroup = (g: string) => tokens.filter((t) => t.group.startsWith(g));

describe("design tokens (src/styles/tokens.css)", () => {
  const palette = inGroup("Colour · brand palette");

  it("the brand palette has exactly 9 colours, all hex", () => {
    expect(palette.map((t) => t.name.replace("--color-", ""))).toEqual(["granat", "granat-clar", "groc", "paper", "crema", "linia", "suau", "tinta", "verd"]);
    for (const t of palette) expect(t.value).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("semantic colours only point at the palette (or white): no 10th colour sneaks in", () => {
    const names = new Set(palette.map((t) => t.name));
    for (const t of inGroup("Colour · semantic")) {
      const alias = aliasOf(t.value);
      expect(alias ? names.has(alias) : t.value === "#fff", `${t.name}: ${t.value}`).toBe(true);
    }
  });

  it("text sizes keep their paired line-height", () => {
    expect(tokens.find((t) => t.name === "--text-kpi")?.lineHeight).toBe("1");
    expect(tokens.find((t) => t.name === "--text-caption")?.lineHeight).toBeUndefined();
  });
});
