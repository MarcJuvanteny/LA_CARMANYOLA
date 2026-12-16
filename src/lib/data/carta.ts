// Carta simulada. Font de veritat: docs/CARTA.md (i, més endavant, la taula `dishes`).
// Preus en cèntims. Els noms dels plats sempre en català.

export type Idioma = "ca" | "es" | "en";
export type Seccio = "casa" | "fes" | "acompanyar" | "postres" | "begudes";
export type Temporada = "tot l'any" | "tardor" | "hivern" | "primavera" | "estiu";
export const temporades: Temporada[] = ["tot l'any", "tardor", "hivern", "primavera", "estiu"];

/** Els 14 al·lèrgens de declaració obligatòria a la UE, amb els noms que fa servir la carta. */
export const ALERGENS = [
  "gluten",
  "crustacis",
  "ou",
  "peix",
  "cacauets",
  "soja",
  "llet",
  "fruits de closca",
  "api",
  "mostassa",
  "sèsam",
  "sulfits",
  "tramussos",
  "mol·luscs",
] as const;

export interface Plat {
  slug: string;
  nom: string;
  seccio: Seccio;
  preu: number;
  temporada: Temporada;
  etiquetes: string[];
  alergens: string[];
  queQuedaOk: boolean;
  disponible: boolean;
  /** Tret de la carta: no surt a la web ni es pot demanar, però les vendes antigues el troben. */
  arxivat?: boolean;
  /** Foto pujada des del panell (Supabase Storage). Si no n'hi ha, la web fa servir la de la fitxa. */
  imatge?: string;
  descripcio: Record<Idioma, string>;
  suplement?: { nom: string; preu: number };
  /** Informació nutricional per ració (segon nivell a la fitxa). Sense dades, no es mostra. */
  nutricio?: Nutricio;
}

/**
 * Valors per ració, en l'ordre del Reglament (UE) 1169/2011. Els calcula l'amo (BEDCA i els gramatges de la fitxa).
 * Només informació: cap reclam nutricional (Reglament (UE) 1924/2006).
 */
export interface Nutricio {
  grams: number;
  kcal: number;
  greixos: number;
  saturats: number;
  hidrats: number;
  sucres: number;
  proteines: number;
  sal: number;
}

export const CAMPS_NUTRICIO = ["grams", "kcal", "greixos", "saturats", "hidrats", "sucres", "proteines", "sal"] as const;

/** Una fila de la base de dades (jsonb) → Nutricio, o res si hi falta algun valor. */
export function nutricioValida(x: unknown): Nutricio | undefined {
  if (!x || typeof x !== "object") return undefined;
  const o = x as Record<string, unknown>;
  return CAMPS_NUTRICIO.every((k) => typeof o[k] === "number" && Number.isFinite(o[k]) && (o[k] as number) >= 0) ? (o as unknown as Nutricio) : undefined;
}

export const plats: Plat[] = [
  {
    slug: "la-de-sempre",
    nom: "La de Sempre",
    seccio: "casa",
    preu: 1150,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: ["sulfits"],
    queQuedaOk: true,
    disponible: true,
    descripcio: {
      ca: "Botifarra amb mongetes de Santa Pau.",
      es: "Butifarra con judías de Santa Pau.",
      en: "Catalan sausage with Santa Pau beans.",
    },
  },
  {
    slug: "pollastre-de-diumenge",
    nom: "Pollastre de Diumenge",
    seccio: "casa",
    preu: 1150,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: ["fruits de closca", "sulfits"],
    queQuedaOk: true,
    disponible: true,
    descripcio: {
      ca: "Pollastre amb prunes i pinyons.",
      es: "Pollo con ciruelas y piñones.",
      en: "Chicken with prunes and pine nuts.",
    },
  },
  {
    slug: "l-esqueixat",
    nom: "L'Esqueixat",
    seccio: "casa",
    preu: 1250,
    temporada: "tot l'any",
    etiquetes: ["fred"],
    alergens: ["peix"],
    queQuedaOk: true,
    disponible: true,
    descripcio: {
      ca: "Plat fred.",
      es: "Plato frío.",
      en: "Served cold.",
    },
  },
  {
    slug: "tot-escalivat",
    nom: "Tot Escalivat",
    seccio: "casa",
    preu: 1090,
    temporada: "tot l'any",
    etiquetes: ["vegà"],
    alergens: [],
    queQuedaOk: true,
    disponible: true,
    descripcio: {
      ca: "Vegà. Si el vols amb anxoves, demana-ho.",
      es: "Vegano. Si lo quieres con anchoas, pídelo.",
      en: "Vegan. Ask for anchovies if you fancy them.",
    },
    suplement: { nom: "Amb anxoves", preu: 200 },
  },
  {
    slug: "fricando-amb-bolets",
    nom: "Fricandó amb Bolets",
    seccio: "casa",
    preu: 1290,
    temporada: "tardor",
    etiquetes: [],
    alergens: ["gluten", "fruits de closca"],
    queQuedaOk: true,
    disponible: true,
    descripcio: {
      ca: "El fricandó de tota la vida, amb bolets del Solsonès.",
      es: "El fricandó de toda la vida, con setas del Solsonès.",
      en: "Classic fricandó stew with mushrooms from the Solsonès.",
    },
  },
  {
    slug: "la-castanyera",
    nom: "La Castanyera",
    seccio: "casa",
    preu: 1190,
    temporada: "tardor",
    etiquetes: ["vegetarià"],
    alergens: ["llet"],
    queQuedaOk: true,
    disponible: true,
    descripcio: {
      ca: "Vegetariana, amb castanyes del Montseny i moniato.",
      es: "Vegetariana, con castañas del Montseny y boniato.",
      en: "Vegetarian, with Montseny chestnuts and sweet potato.",
    },
  },
  {
    slug: "fes-te-l-tu",
    nom: "Fes-te'l tu",
    seccio: "fes",
    preu: 1390,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: ["gluten", "fruits de closca"],
    queQuedaOk: false,
    disponible: true,
    descripcio: {
      ca: "Plat, guarnició, 2 acompanyaments i salsa a part. La picada hi és inclosa.",
      es: "Plato, guarnición, 2 acompañamientos y salsa aparte. La picada va incluida.",
      en: "Main, side, 2 extras and sauce on the side. Picada included.",
    },
  },
  {
    slug: "coca-de-recapte",
    nom: "Coca de recapte",
    seccio: "acompanyar",
    preu: 350,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: ["gluten"],
    queQuedaOk: false,
    disponible: true,
    descripcio: { ca: "", es: "", en: "" },
  },
  {
    slug: "pa-amb-tomaquet",
    nom: "Pa amb tomàquet per muntar",
    seccio: "acompanyar",
    preu: 250,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: ["gluten"],
    queQuedaOk: false,
    disponible: true,
    descripcio: { ca: "", es: "", en: "" },
  },
  {
    slug: "olives-i-encurtits",
    nom: "Olives i encurtits",
    seccio: "acompanyar",
    preu: 250,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: ["sulfits"],
    queQuedaOk: false,
    disponible: true,
    descripcio: { ca: "", es: "", en: "" },
  },
  {
    slug: "crema-catalana",
    nom: "Crema catalana",
    seccio: "postres",
    preu: 350,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: ["llet", "ou"],
    queQuedaOk: false,
    disponible: true,
    descripcio: { ca: "", es: "", en: "" },
  },
  {
    slug: "pa-amb-xocolata",
    nom: "Pa amb tomàquet i xocolata",
    seccio: "postres",
    preu: 350,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: ["gluten", "llet"],
    queQuedaOk: false,
    disponible: true,
    descripcio: { ca: "", es: "", en: "" },
  },
  {
    slug: "mel-i-mato",
    nom: "Mel i mató",
    seccio: "postres",
    preu: 350,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: ["llet"],
    queQuedaOk: false,
    disponible: true,
    descripcio: { ca: "", es: "", en: "" },
  },
  {
    slug: "llimonada-de-marialluisa",
    nom: "Llimonada de marialluïsa",
    seccio: "begudes",
    preu: 190,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: [],
    queQuedaOk: false,
    disponible: true,
    descripcio: { ca: "", es: "", en: "" },
  },
  {
    slug: "vermut-sense-alcohol",
    nom: "Vermut sense alcohol",
    seccio: "begudes",
    preu: 220,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: ["sulfits"],
    queQuedaOk: false,
    disponible: true,
    descripcio: { ca: "", es: "", en: "" },
  },
  {
    slug: "beguda-de-temporada",
    nom: "Beguda de temporada",
    seccio: "begudes",
    preu: 220,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: [],
    queQuedaOk: false,
    disponible: true,
    descripcio: { ca: "", es: "", en: "" },
  },
  {
    slug: "aigua",
    nom: "Aigua",
    seccio: "begudes",
    preu: 80,
    temporada: "tot l'any",
    etiquetes: [],
    alergens: [],
    queQuedaOk: false,
    disponible: true,
    descripcio: { ca: "", es: "", en: "" },
  },
];

/** El Dinar: qualsevol carmanyola + beguda o postre. */
export const SUPLEMENT_DINAR = 200;

export const seccions: Seccio[] = ["casa", "fes", "acompanyar", "postres", "begudes"];

/** Preu màxim d'un plat, en cèntims (el mateix límit que comprova el servidor). */
export const PREU_MAXIM = 100_000;

export type ErrorPreu = "buit" | "format" | "maxim";

/** Llegeix el preu que escriu l'amo ("12,50", "12.5", "9") en cèntims, o diu per què no és vàlid. */
export function llegeixPreu(text: string): { centims: number } | { error: ErrorPreu } {
  const net = text.trim();
  if (!net) return { error: "buit" };
  if (!/^\d+([.,]\d*)?$/.test(net)) return { error: "format" };
  const centims = Math.round(Number(net.replace(",", ".")) * 100);
  if (centims > PREU_MAXIM) return { error: "maxim" };
  return { centims };
}
