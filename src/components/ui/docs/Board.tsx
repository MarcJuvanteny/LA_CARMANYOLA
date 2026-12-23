"use client";
/**
 * "At a glance": every component of the library on one board, in numbered cards.
 * Docs only. Each card renders the real component from src/components/ui; the palette is read from tokens.css.
 */
import { useState, type ReactNode } from "react";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { AiCard, AiEyebrow, Card, CardTitle } from "../Card";
import { CarnetDots } from "../CarnetDots";
import { Field, Input, Select } from "../Field";
import { Meter } from "../Meter";
import { PageHeader } from "../PageHeader";
import { Pill } from "../Pill";
import { Segmented } from "../Segmented";
import { StatCard } from "../StatCard";
import { TableWrap, td, th } from "../Table";
import { contrastPairs, css } from "./contrast";
import { inGroup, shortName, tokens } from "./tokens";

function Tile({ n, title, className = "", children }: { n: string; title: string; className?: string; children: ReactNode }) {
  return (
    <section className={`rounded-[22px] border border-border bg-paper p-5 ${className}`}>
      <h3 className="eyebrow mb-4 !mt-0 flex gap-2.5 text-text/80 !text-[0.72rem] !font-semibold !tracking-[0.2em]" style={{ fontFamily: "var(--font-cos)" }}>
        <span>{n}</span>
        <span className="uppercase">{title}</span>
      </h3>
      {children}
    </section>
  );
}

export function Board() {
  const [period, setPeriod] = useState("setmana");
  const palette = inGroup("Colour · brand palette");
  return (
    <div className="board not-prose">
      <header className="mb-8 mt-2 text-center">
        <p className="text-[2.6rem] leading-none tracking-[0.06em] text-granat sm:text-[3.4rem]" style={{ fontFamily: "var(--font-titol)" }}>LA CARMANYOLA</p>
        <p className="eyebrow mt-3 !tracking-[0.5em] text-text/80">UI kit · interface study</p>
      </header>

      <div className="columns-1 gap-4 md:columns-2 xl:columns-3 [&>section]:mb-4 [&>section]:break-inside-avoid">
        <Tile n="01" title="Colour palette">
          <div className="grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-6 md:grid-cols-3">
            {palette.map((t) => (
              <div key={t.name} className="text-center">
                <div className="mx-auto size-12 rounded-pill border border-border" style={{ background: `var(${t.name})` }} />
                <p className="mt-2 text-hint font-semibold text-text">{shortName(t.name, "color")}</p>
                <p className="font-mono text-[0.65rem] uppercase text-text/80">{t.value}</p>
              </div>
            ))}
          </div>
        </Tile>

        <Tile n="02" title="Typography">
          <div className="flex items-center gap-5">
            <span className="text-[5.5rem] leading-none text-granat" style={{ fontFamily: "var(--font-titol)" }}>Aa</span>
            <ul className="m-0 list-none space-y-0.5 border-l border-border p-0 pl-5 text-body-sm">
              <li className="text-title text-text" style={{ fontFamily: "var(--font-titol)" }}>Redgato · titles</li>
              <li className="font-light">Acumin · light</li>
              <li>Acumin · regular</li>
              <li className="font-medium">Acumin · medium</li>
              <li className="font-semibold">Acumin · semibold</li>
            </ul>
          </div>
        </Tile>

        <Tile n="03" title="Buttons">
          <div className="flex flex-wrap items-start gap-x-4 gap-y-3">
            {[
              ["primary", <Button key="a">Desa els canvis</Button>],
              ["outline", <Button key="b" variant="outline">Cancel·la</Button>],
              ["ghost", <Button key="c" variant="ghost">Edita</Button>],
              ["loading", <Button key="d" loading>Desant…</Button>],
              ["disabled", <Button key="e" disabled>Activa l’avís</Button>],
            ].map(([name, button]) => (
              <figure key={name as string} className="m-0 flex flex-col items-start gap-1.5">
                {button}
                <figcaption className="font-mono text-[0.7rem] font-semibold text-text/80">{name}</figcaption>
              </figure>
            ))}
          </div>
        </Tile>

        <Tile n="04" title="Fields">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
            <Field label="Nom del plat" id="b-nom" note="Com surt a la carta.">
              <Input defaultValue="Fricandó amb bolets" />
            </Field>
            <Field label="Secció" id="b-sec">
              <Select defaultValue="casa">
                <option value="casa">De la casa</option>
                <option value="acompanyar">Per acompanyar</option>
              </Select>
            </Field>
            <Field label="Preu" id="b-preu" error="Escriu un preu, per exemple 12,50" className="sm:col-span-2 md:col-span-1 xl:col-span-2">
              <Input defaultValue="doce" aria-label="Preu" />
            </Field>
          </div>
        </Tile>

        <Tile n="05" title="Pills & badge">
          <div className="flex flex-wrap items-center gap-2">
            <Pill>3 carnets complets</Pill>
            <Pill>De la casa</Pill>
            <Pill dashed>Sense foto</Pill>
            <span className="inline-flex items-center gap-2 text-body-sm">
              Vendes
              <Badge>
                3<span className="sr-only"> propostes per revisar</span>
              </Badge>
            </span>
          </div>
        </Tile>

        <Tile n="06" title="Segmented">
          <Segmented
            label="Període"
            value={period}
            onChange={setPeriod}
            options={[
              { value: "dia", label: "Dia" },
              { value: "setmana", label: "Setmana" },
              { value: "mes", label: "Mes" },
            ]}
          />
        </Tile>

        <Tile n="07" title="Progress">
          <div className="flex items-center gap-3">
            <Meter value={0.72} className="flex-1" />
            <span className="xifra text-body-sm font-semibold">72%</span>
          </div>
          <div className="mt-5 flex items-center gap-3 text-body-sm">
            <CarnetDots filled={5} label="5 de 8 paraules" />
            <span>5 de 8 paraules</span>
          </div>
        </Tile>

        <Tile n="08" title="Stat cards">
          <div className="grid grid-cols-2 gap-3">
            <StatCard label="Vendes" value="4.320 €" note="+8% vs setmana passada" />
            <StatCard label="Comandes" value="312" note="Aquesta setmana" />
          </div>
        </Tile>

        <Tile n="09" title="AI card">
          <AiCard>
            <AiEyebrow>Proposta de la IA</AiEyebrow>
            <p className="mt-2 text-body-sm">12 clients no han tornat en 3 setmanes. Vols enviar-los una paraula nova?</p>
            <div className="mt-3 flex gap-2">
              <Button>Revisa-la</Button>
              <Button variant="outline">Ara no</Button>
            </div>
          </AiCard>
        </Tile>

        <Tile n="10" title="Table" >
          <Card className="!p-4">
            <CardTitle>Plats més venuts</CardTitle>
            <TableWrap>
              <table className="mt-2 w-full min-w-0 text-sm">
                <thead>
                  <tr>
                    <th scope="col" className={th}>Plat</th>
                    <th scope="col" className={`${th} text-right`}>Racions</th>
                    <th scope="col" className={`${th} text-right`}>Ingressos</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Fricandó amb bolets", "112", "1.400 €"],
                    ["Canelons de rostit", "98", "1.176 €"],
                    ["Escalivada", "64", "320 €"],
                  ].map(([a, c, d]) => (
                    <tr key={a}>
                      <td className={td}>{a}</td>
                      <td className={`${td} xifra text-right`}>{c}</td>
                      <td className={`${td} xifra text-right`}>{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrap>
          </Card>
        </Tile>

        <Tile n="11" title="Page header">
          <PageHeader title="Vendes" subtitle="Setmana del 15 al 21" actions={<Button variant="outline">Exporta</Button>} />
        </Tile>
      </div>
      <section className="mt-4 rounded-[22px] border border-border bg-paper p-5">
        <h3 className="eyebrow mb-4 !mt-0 flex gap-2.5 text-text/80 !text-[0.72rem] !font-semibold !tracking-[0.2em]" style={{ fontFamily: "var(--font-cos)" }}>
          <span>12</span>
          <span className="uppercase">Contrast · WCAG</span>
        </h3>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-8 p-0 md:grid-cols-2">
          {contrastPairs(tokens).map((p) => (
            <li key={p.fgName + p.bgName} className="grid grid-cols-[2.6rem_1fr_auto] items-center gap-x-3 border-t border-border py-1.5">
              <span className="grid h-6 place-items-center rounded-md border border-border text-hint font-semibold" style={{ background: css(p.bg), color: css(p.fg) }}>Aa</span>
              <span className="text-hint">
                <span className="font-semibold">{p.fgName}</span> on {p.bgName}
                <span className="text-text/80"> · {p.use}</span>
              </span>
              <span className="font-mono text-[0.72rem] font-semibold">
                {p.ratio.toFixed(1)}:1 {p.level}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-hint text-text/80">All pairs pass WCAG AA, checked in tests.</p>
      </section>
    </div>
  );
}
