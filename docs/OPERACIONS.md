# Operacions · La Carmanyola

> Detalls tècnics per mantenir el projecte: simulador, tasques programades, IA i desplegament. La visió general és al [README](../README.md).

## Simulador (`src/lib/sim`)

El restaurant és fictici: totes les dades simulades porten `simulated = true`.

- **Determinista:** cada franja de 15 minuts fa servir la llavor `carmanyola:<slotISO>`. `sim_runs` impedeix duplicats.
- **Paràmetres:** tots a `src/lib/sim/config.ts`. Les dades de negoci (plats, preus, paraules) surten de la base de dades.
- **Perfils ocults:** `sim_profiles` només és accessible amb la service role; el panell no la llegeix mai.
- **Carnet:** `registra_segell()` (SQL) és la mateixa lògica que farà servir `/c/[codi]`.

| Script | Què fa |
|---|---|
| `npm run sim:seed` | Esborra només el simulat i el torna a crear |
| `npm run sim:tick` | Omple les franges pendents fins ara |
| `npm run sim:report` | Informe de coherència (criteris d'acceptació) |
| `npm run sim:reset-demo` | Desfà els canvis fets des del panell, sense tocar l'històric |
| `npm test` | Tests de Vitest |

**Execució periòdica.** `pg_cron` + `pg_net` criden l'app (`supabase/migrations/*_sim_cron.sql`):
`/api/sim/tick` cada 10 min, i `/api/sim/que-queda` i `/api/sim/nightly` cada 30 min (la ruta decideix si és l'hora a Barcelona).
`/api/enviaments` cada 10 min envia les campanyes aprovades quan arriba la seva hora (`campaigns.scheduled_at`).
Cal `Authorization: Bearer $SIM_SECRET`. **Pla B:** en obrir el panell, el servidor posa el restaurant al dia en segon pla.
`GET /api/sim/status` és públic i només retorna agregats.

**Comprovar que el cron funciona:**

```sql
select j.jobname, d.status, d.start_time from cron.job_run_details d join cron.job j using (jobid) order by d.start_time desc limit 5;
select status_code, content from net._http_response order by id desc limit 3;
```

### IA (Gemini)

La IA redacta; els números els calcula SQL (CONTEXT.md §9). Tot passa per `src/lib/ia/gemini.ts`.

- **Clau:** `GEMINI_API_KEY` a `.env.local` i a Vercel (Google AI Studio). Sense clau, el panell fa servir les plantilles de `src/lib/ia/plantilles.ts`.
- **Models:** `GEMINI_MODELS` (opcional, per ordre de preferència). Per defecte `gemini-3.5-flash,gemini-flash-lite-latest`.
- **Targetes** (Vendes, Franges, Clients, Padró): es mostra la plantilla i la IA la redacta en segon pla; el text es desa a `ai_texts` i només es torna a redactar quan canvien les dades.
- **Sota demanda:** Veu de marca (prova), Què Queda (reescriu l'avís), Campanyes (reescriu i demana una campanya nova).
- **Quota:** les accions sota demanda comparteixen un límit per hora (`IA_QUOTA_HORA`, per defecte 30; taula `ai_usage`). Si s'exhaureix, el panell es comporta com si la IA no respongués.
- **Reserves:** `ai_locks` evita que dues instàncies redactin la mateixa targeta alhora.
- **Peticions pendents:** si la IA no pot preparar una campanya demanada, queda "en preparació"; l'amo la pot reintentar i la tasca nocturna ho prova fins a 3 vegades (funcions `ia_panel_*`, només service role). Les de més de 7 dies s'esborren.

### Producció (Vercel + Supabase)

1. `supabase link` i `supabase db push` per aplicar les migracions.
2. A Vercel: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SIM_SECRET` i `TOKENS_SECRET`. Opcionals (sense elles, aquella part no funciona però la resta sí):
   - Pagaments: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`.
   - IA: `GEMINI_API_KEY` (i `GEMINI_MODELS`, `IA_QUOTA_HORA`).
   - Correu: `RESEND_API_KEY`, `CORREU_DES_DE`.
   - Apple Wallet: `APPLE_PASS_TYPE_ID`, `APPLE_TEAM_ID`, `APPLE_PASS_CERT`, `APPLE_PASS_KEY`, `APPLE_WWDR` (i `APPLE_PASS_KEY_PASS`). Instruccions a `src/lib/wallet/apple.ts`.
   - Google Wallet: `GOOGLE_WALLET_ISSUER_ID`, `GOOGLE_WALLET_SA_EMAIL`, `GOOGLE_WALLET_SA_KEY`.
   - Dominis: `APP_URL`, `PANEL_HOSTS`.

   **Aplica les migracions abans de desplegar el codi:** el codi llegeix les columnes noves.
3. Al SQL Editor de Supabase:
   ```sql
   select vault.create_secret('<SIM_SECRET>', 'sim_secret');
   select vault.create_secret('https://<la-teva-app>.vercel.app', 'sim_app_url');
   ```
4. Una vegada, amb `DATABASE_URL` i les claus del projecte al núvol: `npm run sim:seed`.

### Storybook

La biblioteca de components (`src/components/ui/`) es publica com una web estàtica, en un **projecte de Vercel separat** de l'app.

1. A Vercel: **Add New… → Project** i importa el mateix repositori (`LA_CARMANYOLA`). Posa-li un nom propi, p. ex. `la-carmanyola-ui`.
2. A **Configure Project**:
   - **Framework Preset:** `Storybook` (si no surt, `Other`).
   - **Root Directory:** `./`
   - **Build Command:** `npm run build-storybook`
   - **Output Directory:** `storybook-static`
   - **Install Command:** el per defecte (`npm install`).
   - **Environment Variables:** cap. Storybook no fa servir la base de dades ni cap clau: no hi copiïs les de l'app.
3. **Deploy.** L'adreça surt al final (`https://<nom>.vercel.app`): posa-la al README, a la secció *Component library*.
4. Opcional: a **Settings → Git → Ignored Build Step**, perquè només es torni a publicar quan canvien els components:
   ```bash
   git diff --quiet HEAD^ HEAD -- src/components/ui src/styles .storybook src/app/globals.css package.json package-lock.json
   ```
   (Si no hi ha canvis en aquests camins, l'ordre surt amb 0 i Vercel se salta el build.)

No hi posis un `vercel.json` a l'arrel: també el llegiria el projecte de l'app.

## Estructura

- `supabase/migrations/`: esquema amb RLS, motor de simulació i consultes del panell.
- `src/lib/db/panel.ts`: lectures del panell (sessió de l'amo, sense claus de servei).
- `src/app/panel/actions.ts`: el que l'amo aprova, descarta o edita queda desat a la base de dades.
- Textos de la interfície a `messages/ca.json` (next-intl).
- Tipografia de títols: Redgato (`src/app/fonts/Redgato-Regular.woff2`). Els originals .otf/.ttf són a `docs/brand/type/`, fora del repositori per la llicència.

## Compte de demo (portfolio)

Un usuari fictici perquè qualsevol visitant pugui entrar al panell sense accedir a res real. És "amo" (veu i toca tot el panell) però està marcat a `demo_users`, i això canvia quatre coses:

- **No surt cap avís real.** Aprovar una campanya o activar el Què Queda es desa, però no envia correus ni notificacions al wallet, i res no queda programat per al cron.
- **No es poden pujar fotos** al magatzem.
- **La IA té un límit més baix:** 8 crides per hora (`DEMO_IA_QUOTA_HORA`) entre totes. Quan s'exhaureix, el panell fa servir els textos d'exemple.
- **Les dades són les simulades.** El que canviï un visitant es desfà amb `npm run sim:reset-demo`.

Posada en marxa (un cop, contra el projecte de producció):

1. Aplica la migració `20261222090000_compte_demo` (`supabase db push`).
2. A `.env.local`: `DEMO_EMAIL=demo@lacarmanyola.example` i `DEMO_PASSWORD=<mínim 10 caràcters>`. Després `npm run demo:usuari`.
3. A Vercel, variables `NEXT_PUBLIC_DEMO_EMAIL` i `NEXT_PUBLIC_DEMO_PASSWORD` (els mateixos valors) i redesplega: la pàgina `/entra` mostrarà el quadre amb les credencials. Sense aquestes variables no es mostra res.
4. Per reiniciar la demo cada nit, programa `npm run sim:reset-demo` (o crida la mateixa funció des d'un cron).

La contrasenya és pública a propòsit. No la reutilitzis enlloc.
