# La Carmanyola

**Everyone is selling the same bowl. We're bringing back the lunchbox.**

La Carmanyola is a Catalan takeaway restaurant in Poblenou, Barcelona. It doesn't exist. Everything around it does: the ordering site, a loyalty card that lives in your phone's wallet, and a back office where **the AI proposes and the owner decides.**

The restaurant is made up. The engineering is real. Payments run through Stripe (test mode), the loyalty card is a genuine Apple and Google Wallet pass, and the emails really go out. The only simulated part is the customers: about 400 of them, with six months of orders, so the dashboard has something to work with.

> A portfolio project: brand, product design and frontend, end to end.

| | |
|---|---|
| **Website** | [la-carmanyola.vercel.app](https://la-carmanyola.vercel.app) |
| **Back office** (demo login on the page) | [la-carmanyola.vercel.app/panel](https://la-carmanyola.vercel.app/panel) |
| **Component library** (Storybook) | [la-carmanyola.vercel.app/storybook](https://la-carmanyola.vercel.app/storybook) |
| **Case study** | [`docs/cas-estudi.md`](docs/cas-estudi.md) |

![The owner's dashboard: the AI proposes a campaign to win back regulars, written in three languages, with a phone preview.](docs/img/panell-campanyes.png)

---

## The idea

A small takeaway lives on delivery apps: 25–35% commission, and no data about its own customers. It doesn't know who stopped coming, which hours are slow, or what will be left over tonight.

The question behind this project: **can a neighbourhood business have its own marketing tools, with AI, without losing control or its voice?**

So the brand has a point of view. The lunchbox (*carmanyola*) is the Catalan *fiambrera*. The word "bowl" is banned, in the copy and in the code. No "healthy", no discounts, no "leftovers": what is left in the kitchen is called **el Què Queda**. The tone is neighbourly, with a bit of humour, never precious.

## What it does

**For customers: a mobile-first website.** Most people arrive by scanning the QR on the lunchbox.
- The menu in Catalan, Spanish and English, with allergens on every dish.
- A step-by-step builder for your own lunchbox, then pickup time and payment, with a PDF ticket and a one-use QR.

**Loyalty without an app: the *desbowlitzador* card.** It lives in Apple or Google Wallet. Every direct order wins back one word from the house dictionary (*bowl → carmanyola*, *topping → picada*, *foodie → bona forquilla*). Eight words, free dessert, the card starts over. One reward, no tiers, no points. Cardholders also get an alert for **el Què Queda**: what is left in the kitchen in the last half hour of service.

**For the owner: a back office with a brain.**
- Today's summary, orders, sales by time slot, and which customers have gone quiet.
- **Campaigns:** the AI drafts them, the owner reviews and approves, and they go out on schedule.
- **Què Queda:** forecast of what will be left, and the alert to cardholders.
- **Kitchen:** tomorrow's production sheet, ready to print.
- **Menu, seasonal ingredients and brand voice:** the voice is the same document the AI follows when it writes.

Everything the AI proposes is on a butter-yellow card. What belongs to the owner is white.

## How the AI behaves

The AI is an assistant, not the boss.

1. **The database calculates the numbers; the AI only explains and writes.** It can't invent a figure.
2. **The owner always approves.** Nothing goes out without a click, and it can be undone.
3. **Every proposal says why,** with the data behind it.
4. **It works without AI.** If the model doesn't answer, the dashboard falls back to template text with the same numbers.

No personal customer data ever reaches the model, only aggregated figures.

## Decisions worth explaining

- **A restaurant that feels alive.** A simulator creates new orders every few minutes with hidden patterns (Tuesday evenings are slow, the fricandó sells more when it rains, there's a spike at Castanyada), using real Barcelona time and the holiday calendar. The dashboard always has today's data, and the AI always has something to find.
- **Honest results.** Each campaign is compared with a group of customers who didn't get it, to know whether it really brought anyone back.
- **No language prefix in the URL.** The QR printed on the packaging must work the same for everyone, so the site picks the language from the browser.
- **The brand is also code.** Tone and vocabulary rules live in the brand voice the AI follows, and the dashboard flags forbidden words.

## Component library

The back office runs on **La Carmanyola UI**: 13 hand-built components, no UI framework underneath. [Storybook](https://la-carmanyola.vercel.app/storybook) shows every variant and state, when to use each one (and when not), the tone of voice, and accessibility notes.

- **Five colours.** Lighter versions are opacity tints of those colours, never new ones.
- **One source of truth.** Colour, type, spacing, radius and shadow live in [`src/styles/tokens.css`](src/styles/tokens.css). Tailwind generates its classes from it, and the Storybook tokens page reads it directly.
- **Accessible.** Every story passes the automated accessibility check (axe), and the contrast of each colour pair is computed on the tokens page.

![La Carmanyola UI in Storybook: the design tokens page.](docs/img/storybook-tokens.png)

## Built with

Next.js and TypeScript · Tailwind CSS · Storybook · next-intl (Catalan, Spanish, English) · Supabase (Postgres, auth, storage) · Stripe (test mode) · Apple Wallet and Google Wallet · Resend · Gemini · Vercel

## Run it locally

You need **Node.js 20+**, **Docker** and the **Supabase CLI**.

```bash
npm install
npm run db:start     # local database
npm run db:seed      # menu, ingredients, brand voice and the owner user
npm run sim:seed     # customers and six months of simulated orders
npm run dev          # http://localhost:3000
```

The back office is at `/panel`: user `amo@lacarmanyola.local`, password `carmanyola-local` (it only exists locally).

Most things work as is. Some parts need keys in `.env.local`, and without them that part does nothing while the rest keeps working: Stripe test keys (payments), a Gemini key (AI, otherwise template text), a Resend key (email), and Apple or Google Wallet certificates (the card).

| Command | What it does |
|---|---|
| `npm test` | Run the tests |
| `npm run storybook` | Component library at http://localhost:6006 |
| `npm run sim:tick` | Bring the simulated restaurant up to date |
| `npm run sim:reset-demo` | Undo changes made from the dashboard (to show the demo again) |

Deployment, the simulator and the AI: [`docs/OPERACIONS.md`](docs/OPERACIONS.md).

## Where things are

- [`CONTEXT.md`](CONTEXT.md): the full project definition (brand, rules, data model).
- [`docs/cas-estudi.md`](docs/cas-estudi.md): case study and video script.
- [`docs/CARTA.md`](docs/CARTA.md): the menu, dish by dish.
- [`src/components/ui/`](src/components/ui/): the component library, with a Storybook story next to each component.
- [`src/styles/tokens.css`](src/styles/tokens.css): design tokens.
