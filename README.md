# Luthier · Coffee & Workshop

Website, brand system and operating plan for **Luthier**, a guitar workshop (**Gitarabak**) and coffee bar in the same room in Bostanlı, Karşıyaka, İzmir.

The site is in Turkish. The docs are in English, with the Turkish terms kept.

```
npm ci
npm run dev        # http://localhost:4321, unconfirmed facts outlined
npm run teyit      # what still needs the owners' word
npm run yayin      # what is left before going public
npm run build      # → dist/
npm run check      # type-check
```

Node 22.23.4+ (Astro 7's minimum; `.nvmrc` pins 22). Deploys to Cloudflare Workers with Static Assets: Workers Builds runs `npm run build` then `npx wrangler deploy` on every push to `main`.

## Read first

| Doc | What it's for |
|---|---|
| [docs/HANDOFF.md](docs/HANDOFF.md) | **Start here**: where things stand, what was asked for, what's next |
| [docs/01-vision.md](docs/01-vision.md) | The read on the business, audiences, phases |
| [docs/02-brand-system.md](docs/02-brand-system.md) | Names, colour, type, motifs, voice, photography, print applications |
| [docs/03-domain-dns-email.md](docs/03-domain-dns-email.md) | **The launch runbook**: Cloudflare account, domain, Workspace mail, DNS, form mail, recovering `gitarabak.com` |
| [docs/04-website.md](docs/04-website.md) | Stack, pages, where to edit, forms, security, performance |
| [docs/05-commerce-roadmap.md](docs/05-commerce-roadmap.md) | Selling beans, straps and merch in three phases |
| [docs/06-legal-checklist.md](docs/06-legal-checklist.md) | KVKK, e-commerce, İYS, food labelling, invoicing, and the premises: music, Wi-Fi, workshop paperwork, licence, trademarks |
| [docs/07-collaborations.md](docs/07-collaborations.md) | Brand outreach: who, how, templates (TR + EN) |
| [docs/08-local-presence.md](docs/08-local-presence.md) | Google, Apple and Yandex listings, Instagram |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Every default, why it was picked, how to change it |

## Layout

```
src/
  data/site.ts         hours, contact, legal identity, the teyit list. Start here
  content/             services (hizmetler), menu, beans (cekirdekler), products (urunler)
  pages/               one file per page
  components/          Etiket, Strings, FretRule, Zemin, MapBlock, ContactForm, …
  styles/              tokens.css: colour, type, spacing · global.css: how tiles, bays and stones behave
  data/taslar.json     the stones traced from the floor
  lib/tr.ts            Turkish time suffixes (17.00’ye), prices
  assets/              photos, subset fonts, the map
worker/index.ts        /api/form → Cloudflare Email Service
ops/mta-sts/           MTA-STS policy Worker for the mail domain
public/                _headers, _redirects, icons, social cards
scripts/               the floor, fonts, map, icons, social cards, teyit report
brand/                 email signature
```

## Principles, briefly

- No analytics, no cookies, no third-party requests.
- Real photos only.
- *Sen* for customers, *siz* for brands.
- Nothing unconfirmed published as fact.
- Every choice here is a default. See [DECISIONS](docs/DECISIONS.md).

Map data © OpenStreetMap contributors (ODbL). Fonts: Libre Caslon Condensed, Libre Caslon Text, Besley, and the ₺ of Vollkorn (SIL OFL 1.1).
