/**
 * Visual blocks for the "Design tokens" docs page. Everything is read from src/styles/tokens.css
 * through ./tokens: change a value there and these pages follow.
 *
 * Layout: dense on purpose. Swatches are small, long lists run in two columns, so a whole section fits on one screen.
 */
import type { CSSProperties, ReactNode } from "react";
import { aliasOf, inGroup, shortName, tintOf, tokens, type Token } from "./tokens";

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

const mono: CSSProperties = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 11.5 };
/** Secondary text: the ink at reduced opacity (a tint, never another colour). */
const soft: CSSProperties = { opacity: 0.7 };
const hairline = "1px solid var(--color-border)";

function Grid({ min = 150, gap = 10, children }: { min?: number; gap?: number; children: ReactNode }) {
  return <div className="sb-unstyled" style={{ display: "grid", gap, gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, margin: "10px 0 20px" }}>{children}</div>;
}

/** A list of rows, in two columns when there is room. */
function Rows({ children, min = 460 }: { children: ReactNode; min?: number }) {
  return <div className="sb-unstyled" style={{ display: "grid", columnGap: 32, gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, margin: "10px 0 20px", borderTop: hairline }}>{children}</div>;
}

function Row({ token, children, meta }: { token: Token; children: ReactNode; meta?: ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 190px", gap: 12, alignItems: "center", padding: "7px 0", borderBottom: hairline }}>
      <div style={{ minWidth: 0 }}>{children}</div>
      <div style={{ ...mono, lineHeight: 1.45 }}>
        <div style={{ fontWeight: 600 }}>{token.name}</div>
        {token.value && (
          <div style={soft}>
            {token.value}
            {token.lineHeight ? ` / ${token.lineHeight}` : ""}
          </div>
        )}
        {meta}
        {token.note && <div style={{ ...soft, fontFamily: "var(--font-cos)", fontSize: 11.5 }}>{token.note}</div>}
      </div>
    </div>
  );
}

/* ---------- Colour ---------- */

/** The brand colours, with their Tailwind utility and hex value. */
export function Palette() {
  return (
    <Grid min={130}>
      {inGroup("Colour · brand palette").map((t) => (
        <figure key={t.name} style={{ margin: 0, borderRadius: 12, overflow: "hidden", background: "#fff", boxShadow: `0 0 0 1px var(--color-border)` }}>
          <div style={{ height: 56, background: `var(${t.name})` }} />
          <figcaption style={{ padding: "7px 10px 9px", lineHeight: 1.45 }}>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{shortName(t.name, "color")}</div>
            <div style={{ ...mono, ...soft }}>
              {t.value}
            </div>
            <div style={{ ...mono, ...soft }}>bg-{shortName(t.name, "color")}</div>
          </figcaption>
        </figure>
      ))}
    </Grid>
  );
}

/** Semantic aliases: what each colour is for, and which brand colour (or tint of it) it points at. */
export function SemanticColors() {
  return (
    <Rows min={400}>
      {inGroup("Colour · semantic").map((t) => {
        const target = aliasOf(t.value);
        const tint = tintOf(t.value);
        const meta = target ? (
          <div style={soft}>
            → {shortName(target, "color")} · {resolve(t.value)}
          </div>
        ) : tint ? (
          <div style={soft}>
            → {shortName(tint.color, "color")} at {tint.percent}%
          </div>
        ) : null;
        return (
          <Row key={t.name} token={{ ...t, value: "" }} meta={meta}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 28, height: 28, borderRadius: 8, background: `var(${t.name})`, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / .08)", flexShrink: 0 }} />
              <span style={{ ...mono, ...soft }}>
                text-{shortName(t.name, "color")} · bg-{shortName(t.name, "color")}
              </span>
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
    { cls: "bg-tinta/15", label: "tinta/15", use: "Hairline borders and dividers (border)" },
  ];
  return (
    <Grid min={150}>
      {tints.map((t) => (
        <figure key={t.label} style={{ margin: 0 }}>
          <div className={t.cls} style={{ height: 36, borderRadius: 8, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / .06)" }} />
          <figcaption style={{ marginTop: 5, lineHeight: 1.4 }}>
            <span style={{ ...mono, fontWeight: 600 }}>{t.label}</span>
            <div style={{ fontSize: 12, ...soft }}>{t.use}</div>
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
    { fg: rgbOf("tinta"), bg: rgbOf("paper"), fgName: "tinta", bgName: "paper", use: "Body text, secondary text" },
    { fg: rgbOf("tinta"), bg: white, fgName: "tinta", bgName: "white", use: "Text inside cards" },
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
    <Grid min={190}>
      {pairs.map((p) => {
        const r = contrast(p.fg, p.bg);
        return (
          <div key={p.fgName + p.bgName} style={{ borderRadius: 10, overflow: "hidden", boxShadow: `0 0 0 1px var(--color-border)`, background: "#fff" }}>
            <div style={{ background: css(p.bg), color: css(p.fg), padding: "8px 11px", fontWeight: 600, fontSize: 13.5 }}>
              {p.fgName} on {p.bgName}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "5px 11px 7px", fontSize: 11.5 }}>
              <span style={soft}>{p.use}</span>
              <span style={{ ...mono, fontWeight: 600 }}>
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
    <Rows min={520}>
      {inGroup("Typography · families").map((t) => (
        <Row key={t.name} token={t}>
          <div style={{ fontFamily: `var(${t.name})`, fontSize: 24, lineHeight: 1.15 }}>Fricandó amb bolets · 12,50 €</div>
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
          <div style={{ fontFamily: "var(--font-cos)", fontWeight: `var(${t.name})` as CSSProperties["fontWeight"], fontSize: 18 }}>Fricandó amb bolets</div>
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
            <p style={{ margin: 0, maxWidth: 320, lineHeight: `var(${t.name})`, background: "var(--color-paper)", fontFamily: t.name === "--leading-display" ? "var(--font-titol)" : "var(--font-cos)", fontSize: t.name === "--leading-display" ? 20 : 14 }}>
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
    <Rows min={360}>
      {steps.map((n) => (
        <div key={n} style={{ display: "grid", gridTemplateColumns: "40px 120px 1fr", gap: 12, alignItems: "center", padding: "5px 0", borderBottom: hairline }}>
          <span style={{ ...mono, fontWeight: 600 }}>{n}</span>
          <span style={{ ...mono, ...soft }}>
            {+(n * rem).toFixed(3)}rem · {n * rem * 16}px
          </span>
          <span style={{ height: 10, width: `calc(var(--spacing) * ${n})`, background: "var(--color-granat)", borderRadius: 3 }} />
        </div>
      ))}
    </Rows>
  );
}

export function Radii() {
  return (
    <Grid min={150}>
      {inGroup("Radius").map((t) => (
        <figure key={t.name} style={{ margin: 0 }}>
          <div style={{ height: 52, borderRadius: `var(${t.name})`, background: "#fff", boxShadow: "inset 0 0 0 1.5px var(--color-granat)" }} />
          <figcaption style={{ marginTop: 5, ...mono, lineHeight: 1.45 }}>
            <div style={{ fontWeight: 600 }}>rounded-{shortName(t.name, "radius")}</div>
            <div style={soft}>{t.value}</div>
            {t.note && <div style={{ ...soft, fontFamily: "var(--font-cos)" }}>{t.note}</div>}
          </figcaption>
        </figure>
      ))}
    </Grid>
  );
}

export function Shadows() {
  return (
    <Grid min={200}>
      {inGroup("Shadow").map((t) => (
        <figure key={t.name} style={{ margin: 0 }}>
          <div style={{ height: 56, borderRadius: 14, background: "#fff", boxShadow: `var(${t.name})`, margin: "4px 4px 12px" }} />
          <figcaption style={{ ...mono, lineHeight: 1.45 }}>
            <div style={{ fontWeight: 600 }}>shadow-{shortName(t.name, "shadow")}</div>
            {t.note && <div style={{ ...soft, fontFamily: "var(--font-cos)" }}>{t.note}</div>}
          </figcaption>
        </figure>
      ))}
    </Grid>
  );
}
