"use client";

import { useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { actualitzaPlat, creaPlat, pujaFoto, treuFoto, type CanvisPlat } from "@/app/panel/actions";
import { Isotip } from "@/components/brand/Isotip";
import { Button, Card, CardTitle, Dialog, Field, Input, PageHeader, Pill, Segmented, Select, Textarea, cx } from "@/components/ui";
import { ALERGENS, CAMPS_NUTRICIO, llegeixPreu, nutricioValida, temporades, type ErrorPreu, type Idioma, type Nutricio, type Plat, type Seccio, type Temporada } from "@/lib/data/carta";
import { euros } from "@/lib/format";
import { QueQueda, type DadesQueQueda } from "./QueQueda";

interface Props {
  plats: Plat[];
  seccions: Seccio[];
  suplementDinar: number;
  queQueda: DadesQueQueda;
  /** La foto de la fitxa de la web (fitxers de /public), per als plats sense foto pujada. */
  fotosFitxa: Record<string, string>;
}


/** Del model de la pantalla a les columnes de `dishes`. */
function aBaseDeDades(p: Partial<Plat>): Partial<CanvisPlat> {
  return {
    ...(p.nom !== undefined && { name: p.nom }),
    ...(p.seccio !== undefined && { section: p.seccio }),
    ...(p.temporada !== undefined && { season: p.temporada }),
    ...(p.alergens !== undefined && { allergens: p.alergens }),
    ...(p.disponible !== undefined && { available: p.disponible }),
    ...(p.preu !== undefined && { price_cents: p.preu }),
    ...(p.descripcio !== undefined && { description: p.descripcio }),
    ...(p.arxivat !== undefined && { archived: p.arxivat }),
    ...("nutricio" in p && { nutrition: p.nutricio ?? null }),
  };
}

export function CartaView({ plats: inicials, seccions, suplementDinar, queQueda, fotosFitxa }: Props) {
  const t = useTranslations("panel.carta");
  const tPanel = useTranslations("panel");
  const router = useRouter();
  const [plats, setPlats] = useState(inicials);
  const actius = plats.filter((p) => !p.arxivat);
  const arxivats = plats.filter((p) => p.arxivat);
  const [obert, setObert] = useState<string | null>(null);
  const actual = actius.find((p) => p.slug === obert);
  const [error, setError] = useState(false);
  // El que s'està escrivint (nom, preu, descripció) es desa en sortir del camp o en tancar la fitxa.
  const pendents = useRef<Record<string, Partial<Plat>>>({});
  const [afegint, setAfegint] = useState(false);
  const [creant, startCrea] = useTransition();

  const desa = (slug: string, patch: Partial<Plat>) => {
    const tot = { ...pendents.current[slug], ...patch };
    delete pendents.current[slug];
    if (tot.nom !== undefined && !tot.nom.trim()) delete tot.nom;
    if (!Object.keys(tot).length) return;
    setError(false);
    actualitzaPlat(slug, aBaseDeDades(tot)).catch(() => setError(true));
  };

  const canvia = (slug: string, patch: Partial<Plat>, ara = true) => {
    setPlats((ps) => ps.map((p) => (p.slug === slug ? { ...p, ...patch, ...(patch.arxivat ? { disponible: false } : {}) } : p)));
    if (ara) desa(slug, patch);
    else pendents.current[slug] = { ...pendents.current[slug], ...patch };
  };

  const tanca = () => {
    if (obert) desa(obert, {});
    setObert(null);
  };

  const crea = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const nom = String(form.get("nom") ?? "").trim();
    const seccio = String(form.get("seccio")) as Seccio;
    if (!nom) return;
    setError(false);
    startCrea(async () => {
      try {
        const slug = await creaPlat(nom, seccio);
        setPlats((ps) => [
          ...ps,
          { slug, nom, seccio, preu: 0, temporada: "tot l'any", etiquetes: [], alergens: [], queQuedaOk: seccio === "casa", disponible: false, descripcio: { ca: "", es: "", en: "" } },
        ]);
        setObert(slug);
        setAfegint(false);
        router.refresh();
      } catch {
        setError(true);
      }
    });
  };

  return (
    <>
      <PageHeader
        title={t("titol")}
        subtitle={t("subtitol", { n: actius.filter((p) => p.disponible).length, total: actius.length })}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Pill>{t("dinar", { preu: euros(suplementDinar) })}</Pill>
            <Button onClick={() => setAfegint((v) => !v)} aria-expanded={afegint}>
              {t("afegeix")}
            </Button>
          </div>
        }
      />

      <QueQueda {...queQueda} />

      {afegint && (
        <Card className="mb-5">
          <form onSubmit={crea} className="flex flex-wrap items-end gap-3">
            <Field label={t("nom")} id="nou-nom" className="min-w-[200px] flex-1">
              <Input id="nou-nom" name="nom" required maxLength={60} autoFocus placeholder={t("nomPlaceholder")} />
            </Field>
            <Field label={t("seccioLabel")} id="nou-seccio">
              <Select id="nou-seccio" name="seccio" defaultValue="casa">
                {seccions.map((s) => (
                  <option key={s} value={s}>
                    {t(`seccio.${s}`)}
                  </option>
                ))}
              </Select>
            </Field>
            <Button type="submit" loading={creant}>
              {creant ? t("creant") : t("crea")}
            </Button>
            <Button variant="ghost" onClick={() => setAfegint(false)}>
              {t("cancel")}
            </Button>
            <p className="w-full text-[0.8rem] text-tinta">{t("nouNota")}</p>
          </form>
        </Card>
      )}

      {error && (
        <p role="alert" className="mb-5 rounded-2xl bg-granat/10 p-4 text-sm font-semibold text-granat">
          {t("errorDesa")}
        </p>
      )}

      <Card>
          {seccions.map((s, idx) => {
            const llista = actius.filter((p) => p.seccio === s);
            if (!llista.length) return null;
            return (
              <section key={s} className={cx(idx > 0 && "mt-7")}>
                <div className="flex items-end justify-between gap-3">
                  <CardTitle as="h2">{t(`seccio.${s}`)}</CardTitle>
                  <span className="eyebrow hidden text-tinta sm:block" aria-hidden>
                    {t("aLaVenda")}
                  </span>
                </div>
                <ul className="mt-2">
                  {llista.map((p) => (
                    <li
                      key={p.slug}
                      className={cx(
                        "group/fila -mx-2 flex items-center justify-between gap-4 rounded-xl border-t border-border px-2 py-1.5 hover:bg-paper",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setObert(p.slug)}
                        aria-haspopup="dialog"
                        aria-label={t("editaPlat", { plat: p.nom })}
                        className="flex min-h-11 min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 text-left"
                      >
                        <span className={cx("font-medium", !p.disponible && "text-tinta")}>{p.nom}</span>
                        {p.temporada !== "tot l'any" && <Etiqueta>{t(`temporades.${p.temporada}`)}</Etiqueta>}
                        {p.etiquetes.map((e) => (
                          <Etiqueta key={e}>{e}</Etiqueta>
                        ))}
                        <span aria-hidden className="text-[0.8rem] text-tinta opacity-0 transition-opacity group-hover/fila:opacity-100">
                          ✎
                        </span>
                      </button>
                      <span className="flex items-center gap-4">
                        <span className={cx("w-16 text-right text-[0.92rem] tabular-nums", !p.disponible && "text-tinta")}>{euros(p.preu)}</span>
                        <Interruptor on={p.disponible} onChange={(disponible) => canvia(p.slug, { disponible })} label={t("aLaVendaPlat", { plat: p.nom })} />
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}

          {arxivats.length > 0 && (
            <details className="group mt-8 border-t border-border pt-4">
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-[0.9rem] font-medium text-tinta [&::-webkit-details-marker]:hidden">
                {t("arxivats", { n: arxivats.length })}
                <span aria-hidden className="transition-transform group-open:rotate-180">
                  ⌄
                </span>
              </summary>
              <ul className="mt-1">
                {arxivats.map((p) => (
                  <li key={p.slug} className="flex items-center justify-between gap-3 border-t border-border py-2 text-[0.92rem] text-tinta">
                    <span>
                      {p.nom} · {t(`seccio.${p.seccio}`)}
                    </span>
                    <button type="button" className="min-h-11 font-medium text-granat underline underline-offset-2" onClick={() => canvia(p.slug, { arxivat: false })}>
                      {t("recupera")}
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}

          <p className="mt-6 text-[0.82rem] text-tinta">{t("nota")}</p>
      </Card>

      <Dialog open={!!actual} title={actual?.nom ?? ""} onClose={tanca} closeLabel={tPanel("tanca")}>
        {actual && (
          <Fitxa
            key={actual.slug}
            plat={actual}
            fotoFitxa={fotosFitxa[actual.slug]}
            seccions={seccions}
            onCanvi={(patch, ara) => canvia(actual.slug, patch, ara)}
            onFet={tanca}
            onArxiva={() => {
              canvia(actual.slug, { arxivat: true });
              setObert(null);
            }}
          />
        )}
      </Dialog>
    </>
  );
}

function Fitxa({
  plat,
  fotoFitxa,
  seccions,
  onCanvi,
  onFet,
  onArxiva,
}: {
  plat: Plat;
  fotoFitxa?: string;
  seccions: Seccio[];
  onCanvi: (patch: Partial<Plat>, ara?: boolean) => void;
  onFet: () => void;
  onArxiva: () => void;
}) {
  const t = useTranslations("panel.carta");
  const [nom, setNom] = useState(plat.nom);
  const [errorNom, setErrorNom] = useState(false);
  const [idioma, setIdioma] = useState<Idioma>("ca");
  const [confirma, setConfirma] = useState(false);

  return (
    <>
      <div className="space-y-4">
        <Foto plat={plat} fotoFitxa={fotoFitxa} onCanvi={(imatge) => onCanvi({ imatge }, false)} />

        {/* Un nom buit no es desa: el plat es queda amb l'últim nom bo i l'amo veu per què. */}
        <Field label={t("nom")} id="nom" note={t("nomCatala")} error={errorNom ? t("errorNom") : undefined}>
          <Input
            value={nom}
            maxLength={60}
            onChange={(e) => {
              setNom(e.target.value);
              if (e.target.value.trim()) {
                setErrorNom(false);
                onCanvi({ nom: e.target.value }, false);
              }
            }}
            onBlur={() => (nom.trim() ? onCanvi({ nom: plat.nom }) : setErrorNom(true))}
            className="font-medium"
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <PreuInput centims={plat.preu} onChange={(preu) => onCanvi({ preu }, false)} onCommit={() => onCanvi({ preu: plat.preu })} />
          <Field label={t("temporada")} id="temporada">
            <Select id="temporada" value={plat.temporada} onChange={(e) => onCanvi({ temporada: e.target.value as Temporada })}>
              {temporades.map((tp) => (
                <option key={tp} value={tp}>
                  {t(`temporades.${tp}`)}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field label={t("seccioLabel")} id="seccio">
          <Select id="seccio" value={plat.seccio} onChange={(e) => onCanvi({ seccio: e.target.value as Seccio })}>
            {seccions.map((s) => (
              <option key={s} value={s}>
                {t(`seccio.${s}`)}
              </option>
            ))}
          </Select>
        </Field>

        {plat.suplement && (
          <p className="text-[0.88rem]">
            {plat.suplement.nom}: <strong className="font-semibold">+{euros(plat.suplement.preu)}</strong>
          </p>
        )}

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="eyebrow text-tinta" id="descripcio-label">
              {t("descripcio")}
            </span>
            <Segmented<Idioma>
              label={t("idioma")}
              value={idioma}
              onChange={setIdioma}
              options={[
                { value: "ca", label: "CA" },
                { value: "es", label: "ES" },
                { value: "en", label: "EN" },
              ]}
            />
          </div>
          <Textarea
            aria-labelledby="descripcio-label"
            value={plat.descripcio[idioma]}
            placeholder={t("senseDescripcio")}
            rows={3}
            onChange={(e) => onCanvi({ descripcio: { ...plat.descripcio, [idioma]: e.target.value } }, false)}
            onBlur={() => onCanvi({ descripcio: plat.descripcio })}
          />
        </div>

        <fieldset>
          <legend className="eyebrow mb-2 text-tinta">{t("alergens")}</legend>
          <div className="flex flex-wrap gap-1.5">
            {ALERGENS.map((a) => {
              const on = plat.alergens.includes(a);
              return (
                <button
                  key={a}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onCanvi({ alergens: on ? plat.alergens.filter((x) => x !== a) : [...plat.alergens, a] })}
                  className={cx(
                    "min-h-9 pointer-coarse:min-h-11 rounded-full border px-3 text-[0.8rem] transition-colors",
                    on ? "border-tinta bg-tinta text-white" : "border-border text-tinta hover:border-tinta/40 hover:text-tinta",
                  )}
                >
                  {a}
                </button>
              );
            })}
          </div>
        </fieldset>

        <NutricioCamps key={plat.slug} nutricio={plat.nutricio} onDesa={(nutricio) => onCanvi({ nutricio })} />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        {confirma ? (
          <div className="flex flex-wrap items-center gap-2" role="alert">
            <p className="w-full text-[0.85rem]">{t("arxivaPregunta", { plat: plat.nom })}</p>
            <Button onClick={onArxiva}>{t("arxivaSi")}</Button>
            <Button variant="ghost" onClick={() => setConfirma(false)}>
              {t("cancel")}
            </Button>
          </div>
        ) : (
          <>
            <button type="button" className="min-h-11 text-[0.88rem] font-medium text-tinta underline underline-offset-2 hover:text-granat" onClick={() => setConfirma(true)}>
              {t("arxiva")}
            </button>
            <Button onClick={onFet}>{t("fet")}</Button>
          </>
        )}
      </div>
    </>
  );
}

/** Redueix la foto al navegador (900 px de costat, webp) abans de pujar-la: pesa poc i manté la transparència. */
async function redueix(fitxer: File): Promise<File> {
  const bmp = await createImageBitmap(fitxer);
  const escala = Math.min(1, 900 / Math.max(bmp.width, bmp.height));
  const llenc = document.createElement("canvas");
  llenc.width = Math.round(bmp.width * escala);
  llenc.height = Math.round(bmp.height * escala);
  llenc.getContext("2d")!.drawImage(bmp, 0, 0, llenc.width, llenc.height);
  const blob = (tipus: string) => new Promise<Blob | null>((r) => llenc.toBlob(r, tipus, 0.85));
  let b = await blob("image/webp");
  // Safari antic no fa webp: torna png; si pesa massa, jpeg.
  if (!b || (b.type !== "image/webp" && b.size > 1_000_000)) b = await blob("image/jpeg");
  if (!b) throw new Error("No s'ha pogut llegir la foto");
  return new File([b], `foto.${b.type.split("/")[1]}`, { type: b.type });
}

function Foto({ plat, fotoFitxa, onCanvi }: { plat: Plat; fotoFitxa?: string; onCanvi: (imatge: string | undefined) => void }) {
  const t = useTranslations("panel.carta");
  const input = useRef<HTMLInputElement>(null);
  const [pujant, startPuja] = useTransition();
  const [error, setError] = useState(false);
  const src = plat.imatge ?? fotoFitxa;

  const tria = (fitxer: File | undefined) => {
    if (!fitxer) return;
    setError(false);
    startPuja(async () => {
      try {
        const dades = new FormData();
        dades.set("foto", await redueix(fitxer));
        onCanvi(await pujaFoto(plat.slug, dades));
      } catch {
        setError(true);
      }
    });
  };

  return (
    <div className="flex items-center gap-4">
      <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-2xl bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {src ? <img src={src} alt={plat.nom} className="size-full object-contain" /> : <Isotip className="size-8 opacity-30" />}
      </div>
      <div className="min-w-0 space-y-1">
        <input ref={input} type="file" accept="image/webp,image/png,image/jpeg" className="sr-only" tabIndex={-1} onChange={(e) => tria(e.target.files?.[0])} />
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => input.current?.click()} disabled={pujant}>
            {pujant ? t("fotoPujant") : src ? t("fotoCanvia") : t("fotoPuja")}
          </Button>
          {plat.imatge && (
            <button
              type="button"
              className="min-h-11 px-2 text-[0.85rem] font-medium text-tinta underline underline-offset-2 hover:text-granat"
              disabled={pujant}
              onClick={() => treuFoto(plat.slug).then(() => onCanvi(undefined), () => setError(true))}
            >
              {t("fotoTreu")}
            </button>
          )}
        </div>
        <p className={cx("text-[0.78rem]", error ? "font-semibold text-granat" : "text-tinta")} role={error ? "alert" : undefined}>
          {error ? t("fotoError") : t("fotoNota")}
        </p>
      </div>
    </div>
  );
}

/** Informació nutricional per ració. Es desa quan hi ha els 8 valors (o quan es buiden tots, per treure-la). */
function NutricioCamps({ nutricio, onDesa }: { nutricio?: Nutricio; onDesa: (n: Nutricio | undefined) => void }) {
  const t = useTranslations("panel.carta.nutricio");
  const [valors, setValors] = useState<Record<string, string>>(() =>
    Object.fromEntries(CAMPS_NUTRICIO.map((k) => [k, nutricio ? String(nutricio[k]).replace(".", ",") : ""])),
  );
  const [incomplet, setIncomplet] = useState(false);

  const desa = () => {
    const nets = Object.fromEntries(CAMPS_NUTRICIO.map((k) => [k, valors[k].trim().replace(",", ".")]));
    if (CAMPS_NUTRICIO.every((k) => nets[k] === "")) {
      setIncomplet(false);
      if (nutricio) onDesa(undefined);
      return;
    }
    const nombres = Object.fromEntries(CAMPS_NUTRICIO.map((k) => [k, Number(nets[k])]));
    const nova = nutricioValida(CAMPS_NUTRICIO.every((k) => nets[k] !== "") ? nombres : null);
    setIncomplet(!nova);
    if (nova && CAMPS_NUTRICIO.some((k) => nova[k] !== nutricio?.[k])) onDesa(nova);
  };

  return (
    <fieldset>
      <legend className="eyebrow mb-1 text-tinta">{t("titol")}</legend>
      <p className="mb-3 text-[0.8rem] text-tinta">{t("nota")}</p>
      <div className="grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-4">
        {CAMPS_NUTRICIO.map((k) => (
          <label key={k} className="flex flex-col gap-1 text-[0.8rem]">
            {t(k)}
            <Input
              inputMode="decimal"
              value={valors[k]}
              onChange={(e) => setValors((v) => ({ ...v, [k]: e.target.value }))}
              onBlur={desa}
              className="tabular-nums"
            />
          </label>
        ))}
      </div>
      {incomplet && (
        <p role="alert" className="mt-2 text-[0.8rem] text-granat">
          {t("incomplet")}
        </p>
      )}
    </fieldset>
  );
}

/** Preu en euros: es desa mentre és vàlid; si queda buit o mal escrit, no es desa i es diu per què en sortir del camp. */
function PreuInput({ centims, onChange, onCommit }: { centims: number; onChange: (c: number) => void; onCommit: () => void }) {
  const t = useTranslations("panel.carta");
  const [text, setText] = useState((centims / 100).toFixed(2).replace(".", ","));
  const [error, setError] = useState<ErrorPreu | null>(null);
  return (
    <Field label={t("preu")} id="preu" error={error ? t(`errorPreu.${error}`) : undefined}>
      <div className="relative">
        <Input
          inputMode="decimal"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            const r = llegeixPreu(e.target.value);
            if ("centims" in r) {
              setError(null);
              onChange(r.centims);
            }
          }}
          onBlur={() => {
            const r = llegeixPreu(text);
            if ("error" in r) setError(r.error);
            else onCommit();
          }}
          className="pr-8 tabular-nums"
        />
        <span aria-hidden className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-tinta">
          €
        </span>
      </div>
    </Field>
  );
}

function Etiqueta({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-paper px-2 py-0.5 text-[0.72rem] text-tinta">{children}</span>;
}

function Interruptor({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className="grid min-h-11 min-w-11 place-items-center">
      <span className={cx("relative h-6 w-10 rounded-full transition-colors", on ? "bg-granat" : "bg-border")}>
        <span className={cx("absolute top-0.5 size-5 rounded-full bg-white shadow transition-[left]", on ? "left-[18px]" : "left-0.5")} />
      </span>
    </button>
  );
}
