/**
 * Visual blocks for the "Design tokens" docs page. Everything is read from src/styles/tokens.css
 * through ./tokens: change a value there and these pages follow.
 */
import type { CSSProperties, ReactNode } from "react";
import { aliasOf, inGroup, shortName, tokens, type Token } from "./tokens";

const byName = new Map(tokens.map((t) => [t.name, t]));

/** Follows var(--x) aliases down to a literal value. */
function resolve(value: string): string {
  const alias = aliasOf(value);
  return alias ? resolve(byName.get(alias)?.value ?? value) : value;
}

/* ---------- Colour maths (WCAG 2.x) ---------- */

type Rgb = [number, number, number];
const hex = (h: string): Rgb => {
  const v = h.replace("#", "");
  const f = v.length === 3 ? v.split("").map((c) => c + c).join("") : v;
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)) as Rgb;
};
const mix = (fg: Rgb, bg: Rgb, alpha: number): Rgb => fg.map((c, i) => Math.round(c * alpha + bg[i] * (1 - alpha))) as Rgb;
const luminance = (rgb: Rgb) => {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: Rgb, b: Rgb) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const rgbOf = (token: string) => hex(resolve(byName.get(`--color-${token}`)?.value ?? "#000"));

/* ---------- Shared bits ---------- */

const mono: CSSProperties = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 12 };

function Grid({ min = 180, children }: { min?: number; children: ReactNode }) {
  return <div className="sb-unstyled" style={{ display: "grid", gap: 16, gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, margin: "16px 0 32px" }}>{children}</div>;
}

function Rows({ children }: { children: ReactNode }) {
  return <div className="sb-unstyled" style={{ display: "grid", gap: 0, margin: "16px 0 32px", borderTop: "1px solid var(--color-linia)" }}>{children}</div>;
}

function Row({ token, children, meta }: { token: Token; children: ReactNode; meta?: ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 220px", gap: 16, alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--color-linia)" }}>
      <div style={{ minWidth: 0 }}>{children}</div>
      <div style={{ ...mono, color: "var(--color-suau)", lineHeight: 1.6 }}>
        <div style={{ color: "var(--color-tinta)", fontWeight: 600 }}>{token.name}</div>
        <div>{token.value}{token.lineHeight ? ` / ${token.lineHeight}` : ""}</div>
        {meta}
        {token.note && <div style={{ fontFamily: "var(--font-cos)", fontSize: 12 }}>{token.note}</div>}
      </div>
    </div>
  );
}

/* ---------- Colour ---------- */

/** The 9 brand colours, with their Tailwind utility and hex value. */
export function Palette() {
  return (
    <Grid>
      {inGroup("Colour · brand palette").map((t) => (
        <figure key={t.name} style={{ margin: 0, borderRadius: 16, overflow: "hidden", background: "#fff", boxShadow: "0 0 0 1px var(--color-linia)" }}>
          <div style={{ height: 88, background: `var(${t.name})` }} />
          <figcaption style={{ padding: "10px 12px 12px" }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{shortName(t.name, "color")}</div>
            <div style={{ ...mono, color: "var(--color-suau)" }}>{t.value}</div>
            <div style={{ ...mono, color: "var(--color-suau)" }}>bg-{shortName(t.name, "color")}</div>
          </figcaption>
        </figure>
      ))}
    </Grid>
  );
}

/** Semantic aliases: what each colour is for, and which brand colour it points at. */
export function SemanticColors() {
  return (
    <Rows>
      {inGroup("Colour · semantic").map((t) => {
        const target = aliasOf(t.value);
        return (
          <Row key={t.name} token={t} meta={target && <div>→ {shortName(target, "color")} · {resolve(t.value)}</div>}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 40, height: 40, borderRadius: 10, background: `var(${t.name})`, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / .08)", flexShrink: 0 }} />
              <span style={{ fontWeight: 600 }}>{shortName(t.name, "color")}</span>
              <span style={{ ...mono, color: "var(--color-suau)" }}>text-{shortName(t.name, "color")} · bg-{shortName(t.name, "color")}</span>
            </div>
          </Row>
        );
      })}
    </Rows>
  );
}

/** Light versions are opacity tints of the palette: the ones the app uses, and where. */
export function Tints() {
  const tints: { cls: string; label: string; use: string }[] = [
    { cls: "bg-granat/10", label: "granat/10", use: "Error messages, heatmap: few orders" },
    { cls: "bg-granat/30", label: "granat/30", use: "Previous period in charts, heatmap" },
    { cls: "bg-granat/75", label: "granat/75", use: "Heatmap: many orders" },
    { cls: "bg-granat", label: "granat", use: "Heatmap: peak, current period" },
    { cls: "bg-verd/15", label: "verd/15", use: "“Payment received” status pill" },
  ];
  return (
    <Grid min={150}>
      {tints.map((t) => (
        <figure key={t.label} style={{ margin: 0 }}>
          <div className={t.cls} style={{ height: 64, borderRadius: 12, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / .06)" }} />
          <figcaption style={{ marginTop: 8 }}>
            <div style={{ ...mono, fontWeight: 600 }}>{t.label}</div>
            <div style={{ fontSize: 12, color: "var(--color-suau)" }}>{t.use}</div>
          </figcaption>
        </figure>
      ))}
    </Grid>
  );
}

/** The text/background pairs the app relies on, with their WCAG contrast computed from the token values. */
export function ContrastPairs() {
  const white: Rgb = [255, 255, 255];
  const pairs: { fg: Rgb; bg: Rgb; fgName: string; bgName: string; use: string }[] = [
    { fg: rgbOf("tinta"), bg: rgbOf("paper"), fgName: "tinta", bgName: "paper", use: "Body text" },
    { fg: rgbOf("suau"), bg: rgbOf("paper"), fgName: "suau", bgName: "paper", use: "Secondary text, labels" },
    { fg: rgbOf("suau"), bg: white, fgName: "suau", bgName: "white", use: "Notes inside cards" },
    { fg: rgbOf("groc"), bg: rgbOf("granat"), fgName: "groc", bgName: "granat", use: "Primary button" },
    { fg: rgbOf("granat"), bg: rgbOf("groc"), fgName: "granat", bgName: "groc", use: "Badge, AI marker" },
    { fg: rgbOf("granat"), bg: rgbOf("paper"), fgName: "granat", bgName: "paper", use: "Links, error text" },
    { fg: rgbOf("granat-clar"), bg: rgbOf("paper"), fgName: "granat-clar", bgName: "paper", use: "Link hover" },
    { fg: rgbOf("granat"), bg: mix(rgbOf("granat"), white, 0.1), fgName: "granat", bgName: "granat/10", use: "Error message box" },
    { fg: white, bg: mix(rgbOf("granat"), white, 0.75), fgName: "white", bgName: "granat/75", use: "Heatmap figures" },
    { fg: white, bg: rgbOf("tinta"), fgName: "white", bgName: "tinta", use: "Selected segment" },
  ];
  const css = (c: Rgb) => `rgb(${c.join(" ")})`;
  return (
    <Grid min={220}>
      {pairs.map((p) => {
        const r = contrast(p.fg, p.bg);
        return (
          <div key={p.fgName + p.bgName} style={{ borderRadius: 14, overflow: "hidden", boxShadow: "0 0 0 1px var(--color-linia)", background: "#fff" }}>
            <div style={{ background: css(p.bg), color: css(p.fg), padding: "14px 14px 12px", fontWeight: 600, fontSize: 15 }}>
              {p.fgName} on {p.bgName}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "8px 14px 10px", fontSize: 12 }}>
              <span style={{ color: "var(--color-suau)" }}>{p.use}</span>
              <span style={{ ...mono, fontWeight: 600, color: "var(--color-tinta)" }}>
                {r.toFixed(1)}:1 {r >= 7 ? "AAA" : r >= 4.5 ? "AA" : "—"}
              </span>
            </div>
          </div>
        );
      })}
    </Grid>
  );
}

/* ---------- Typography ---------- */

export function FontFamilies() {
  return (
    <Rows>
      {inGroup("Typography · families").map((t) => (
        <Row key={t.name} token={t}>
          <div style={{ fontFamily: `var(${t.name})`, fontSize: 30, lineHeight: 1.15 }}>Fricandó amb bolets · 12,50 €</div>
        </Row>
      ))}
    </Rows>
  );
}

export function TypeScale() {
  return (
    <Rows>
      {inGroup("Typography · sizes").map((t) => {
        const display = /display|kpi|title/.test(t.name) && !/subtitle/.test(t.name);
        return (
          <Row key={t.name} token={t}>
            <div
              style={{
                fontSize: `var(${t.name})`,
                lineHeight: t.lineHeight ? `var(${t.name}--line-height)` : 1.3,
                fontFamily: t.name.startsWith("--text-display") || t.name === "--text-title" ? "var(--font-titol)" : "var(--font-cos)",
                fontWeight: display && !t.name.startsWith("--text-display") && t.name !== "--text-title" ? 600 : undefined,
                textTransform: t.name.includes("eyebrow") ? "uppercase" : undefined,
                letterSpacing: t.name.includes("eyebrow") ? "var(--tracking-eyebrow)" : undefined,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {t.name === "--text-kpi" ? "4.320 €" : "Fricandó amb bolets"}
            </div>
          </Row>
        );
      })}
    </Rows>
  );
}

export function Weights() {
  return (
    <Rows>
      {inGroup("Typography · weights").map((t) => (
        <Row key={t.name} token={t}>
          <div style={{ fontFamily: "var(--font-cos)", fontWeight: `var(${t.name})` as CSSProperties["fontWeight"], fontSize: 22 }}>Fricandó amb bolets</div>
        </Row>
      ))}
    </Rows>
  );
}

export function LineHeights() {
  return (
    <Rows>
      {inGroup("Typography · line heights").map((t) => (
        <Row key={t.name} token={t}>
          {t.name.startsWith("--leading") ? (
            <p style={{ margin: 0, maxWidth: 360, lineHeight: `var(${t.name})`, background: "var(--color-crema)", fontFamily: t.name === "--leading-display" ? "var(--font-titol)" : "var(--font-cos)", fontSize: t.name === "--leading-display" ? 22 : 15 }}>
              Cuina tradicional catalana per emportar, al Poblenou, cada dia.
            </p>
          ) : (
            <p style={{ margin: 0, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: `var(${t.name})` }}>Paraules nostres</p>
          )}
        </Row>
      ))}
    </Rows>
  );
}

/* ---------- Spacing, radius, shadow ---------- */

/** Tailwind multiplies one base value: p-5 = 5 × --spacing. Shows the steps the components use. */
export function Spacing() {
  const base = inGroup("Spacing")[0];
  const steps = [1, 1.5, 2, 3, 3.5, 4, 5, 6, 7, 10];
  const rem = parseFloat(base?.value ?? "0.25");
  return (
    <Rows>
      {steps.map((n) => (
        <div key={n} style={{ display: "grid", gridTemplateColumns: "90px 110px 1fr", gap: 16, alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--color-linia)" }}>
          <span style={{ ...mono, fontWeight: 600 }}>{n}</span>
          <span style={{ ...mono, color: "var(--color-suau)" }}>{+(n * rem).toFixed(3)}rem · {n * rem * 16}px</span>
          <span style={{ height: 14, width: `calc(var(--spacing) * ${n})`, background: "var(--color-granat)", borderRadius: 3 }} />
        </div>
      ))}
    </Rows>
  );
}

export function Radii() {
  return (
    <Grid min={170}>
      {inGroup("Radius").map((t) => (
        <figure key={t.name} style={{ margin: 0 }}>
          <div style={{ height: 80, borderRadius: `var(${t.name})`, background: "#fff", boxShadow: "inset 0 0 0 1.5px var(--color-granat)" }} />
          <figcaption style={{ marginTop: 8, ...mono }}>
            <div style={{ fontWeight: 600 }}>rounded-{shortName(t.name, "radius")}</div>
            <div style={{ color: "var(--color-suau)" }}>{t.value}</div>
            {t.note && <div style={{ color: "var(--color-suau)", fontFamily: "var(--font-cos)" }}>{t.note}</div>}
          </figcaption>
        </figure>
      ))}
    </Grid>
  );
}

export function Shadows() {
  return (
    <Grid min={220}>
      {inGroup("Shadow").map((t) => (
        <figure key={t.name} style={{ margin: 0 }}>
          <div style={{ height: 96, borderRadius: 20, background: "#fff", boxShadow: `var(${t.name})`, margin: "8px 8px 20px" }} />
          <figcaption style={mono}>
            <div style={{ fontWeight: 600 }}>shadow-{shortName(t.name, "shadow")}</div>
            {t.note && <div style={{ color: "var(--color-suau)", fontFamily: "var(--font-cos)" }}>{t.note}</div>}
          </figcaption>
        </figure>
      ))}
    </Grid>
  );
}
