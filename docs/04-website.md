# 04 · Website

A static Astro site on Cloudflare Workers with Static Assets, plus one small Worker for the forms. No database, no CMS, no analytics, no cookies, no third-party requests. Everything the owners edit is a plain file.

## Stack (versions as of 18.12.2026)

| Part | Choice | Why |
|---|---|---|
| Framework | **Astro 7.5.2**, static output, no adapter | Every page is prerendered HTML; nothing renders at request time |
| Hosting | **Cloudflare Workers + Static Assets** | Cloudflare now points new projects at Workers rather than Pages. Static asset requests are **free and unlimited**; only `/api/*` runs the Worker ([docs](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)) |
| Tooling | **wrangler 4.176.0** (`send_metrics: false`) | Cloudflare's new `cf` CLI went GA on 08.12.2026, ten days ago. Workers Builds docs still describe Wrangler, and Wrangler gets 18 months of maintenance. `npx cf migrate --dry-run` previews the switch whenever we want it. See D7. |
| Images | `astro:assets` + sharp 0.35.6 at build | AVIF + WebP + JPEG, sized per breakpoint, EXIF stripped |
| Fonts | Self-subset woff2 (`scripts/build-fonts.py`); IBM Plex Mono shipped unmodified (Reserved Font Name) | 292 KB for three families with Turkish; nothing from Google |
| Content | Astro content collections (`glob` / `file` loaders, Zod 4 schemas) | Services, menu, beans and products are Markdown/YAML files that fail the build if malformed |
| Node | 22 (`.nvmrc`) | Astro 7 needs ≥ 22.23.4 |

## Pages

| Path | Page | Lane room |
|---|---|---|
| `/` | Home: hero, the two lanes, "İkisi de ayar işi", map and hours | mixed |
| `/atolye` | Workshop: services, process, FAQ (+ FAQPage JSON-LD), intake form `#on-kayit` | charcoal |
| `/kahve` | Café: menu from `menu.yaml` (+ Menu JSON-LD), beans when listed | pale sage |
| `/hikaye` | Story (draft, under `teyit`) | paper |
| `/dukkan` | Shop: product cards, message-to-order until a checkout link exists | paper |
| `/isbirligi` | Brands: five offers, *siz* form | paper |
| `/iletisim` | Contact: channels, hours, map, form, künye | paper |
| `/kvkk`, `/cerezler` | Privacy notice, cookie notice | paper |
| `/tesekkurler`, `/hata`, `/404` | Form fallback without JavaScript (sent / not sent), not found | |

**Short links** in `public/_redirects`: `/menu`, `/randevu`, `/onkayit`, `/instagram`, `/gitarabak`, `/atelier`, `/shop`, `/contact`.

## Where to change things

| To change | Edit |
|---|---|
| Hours, phone, address, emails, Instagram handles, legal identity | `src/data/site.ts`; also `vars` in `wrangler.jsonc` (form inboxes), `public/_redirects` (`/instagram`, `/gitarabak`) and `brand/email-signature.*` |
| A workshop service | `src/content/hizmetler/NN-name.md` (`taslak: true` hides it) |
| The café menu, prices | `src/content/menu/menu.yaml`. Add `fiyat:` to an item and prices appear; with none, the page says prices are on the board |
| Beans | `src/content/cekirdekler/*.md`. `/kahve#cekirdek` shows origin, process, roast, notes and brew methods; pack size, price, registration number and responsible operator appear once `satista`, `gramaj`, `fiyat`, `kayitNo`, `sorumlu` are filled. `taslak: true` hides a file |
| Products | `src/content/urunler/*.md`. `durum: stokta` + `satinAl:` URL → "Satın al"; without the URL → "Mesajla sipariş". `gorsel` (a photo in `src/assets/`) replaces the terrazzo panel. Coffee bags: fill `gramaj`, `kayitNo`, `sorumlu` before `stokta` (docs/06 B13) |
| Photos | `src/assets/photos/` (JPEG, sRGB). The build makes all sizes |
| Colours, type, spacing | `src/styles/tokens.css` |

Then `npm run build`, or push to `main` and Workers Builds deploys.

## The teyit system

Anything not confirmed by the owners is listed in `site.ts → teyit` with a note in Turkish. Pages mark the spot with `t('key')`.

- **`npm run dev`**: unconfirmed spots get a dashed outline, with the note as a tooltip.
- **`npm run teyit`**: prints the list, where each key is used, draft content, and empty legal fields. `--strict` exits non-zero while anything is open, so it can gate a launch.
- **Production builds** show none of the outlines.

## Forms

```
browser ── POST /api/form ──▶ Worker (worker/index.ts)
                               ├─ honeypot "web" filled or sent < 2.5 s → fake success, nothing sent
                               ├─ "okudum" box missing / required field empty → error
                               ├─ route by konu: genel → merhaba@ · atolye → atolye@ · isbirligi → isbirligi@
                               └─ env.MAILER.send({ from: form@bildirim…, to, replyTo: visitor's e-mail if given, subject, text })
```

- One form component (`ContactForm.astro`) serves three topics. Customers get *sen* labels; brands get *siz*.
- **With JavaScript**: the form submits inline and shows the result in place.
- **Without JavaScript**: the browser checks the required fields itself, then it posts normally and redirects to `/tesekkurler`, or to `/hata` if a check fails.
- If the visitor left only a phone number there is no Reply-To. Call or WhatsApp them: replying goes to `form@bildirim…`, which has no inbox.
- The site stores no form content. The Worker caps the body at 20 KB (also for chunked requests with no length), strips control characters, and limits each field's length.
- No Turnstile or other third-party script (D3). If spam gets through, add Cloudflare's rate limiting on `/api/form` first, Turnstile second.

**Tested locally** (`wrangler dev` with the mail binding, 18.12.2026):

| Case | Result |
|---|---|
| Valid intake | 200, mail to `atolye@` with Reply-To set, Turkish intact |
| Honeypot / too fast | 200 / 303, no mail |
| Missing "okudum" / missing brand on İş birliği | 400 with a Turkish message |
| GET, unknown `/api/x` | 405, 404 |
| No-JS post | 303 → `/tesekkurler` |
| Unknown page | 404 page |
| `/menu` | 302 → `/kahve#menu` |
| Security headers | present |

## Security and privacy

`public/_headers` sets the following on every page:
- a strict **CSP** (`default-src 'self'`, no third-party origins at all),
- `frame-ancestors 'none'`,
- **HSTS**,
- `nosniff`,
- a strict referrer policy,
- a locked-down `Permissions-Policy`,
- immutable caching for `/_astro/*`.

`script-src` allows `'unsafe-inline'` because Astro inlines its small scripts. Hashing them is a possible later hardening.

Other privacy measures:
- **Workers Logs** keeps only the Worker's own error lines (`console.error` when a send fails; they never contain form fields). Per-request invocation logs are off (`observability.logs.invocation_logs: false` in `wrangler.jsonc`) and query strings are redacted. Set `observability.enabled` to `false` to keep nothing.
- **The map** is drawn at build time from OpenStreetMap data (`scripts/build-map.py`). It's an inline SVG themed with the site's colours, so visitors' browsers never contact Google.
- **Instagram** is linked, never embedded.
- **Cloudflare features that set cookies** (Bot Fight Mode challenges, for example) would change the "no cookies" statement. If one is turned on, update `/cerezler` first.

## Performance (measured 18.12.2026, local preview, before the review fixes)

Measure again before launch: the review removed one script and stopped three fonts being inlined.

| Page | Requests | Transfer (decoded) | HTML gzip | Notes |
|---|---|---|---|---|
| `/` desktop | 12 | ~700 KB | 34 KB | inline map is 22 KB gzipped |
| `/atolye` mobile | 10 | ~310 KB | 14 KB | |
| `/kahve` mobile | 9 | ~320 KB | 10 KB | |

Fonts are about 200 KB of that and are cached across pages. Photos are AVIF. The two biggest wins already taken:
- the map, from 138 KB to 52 KB raw by using integer relative paths and one path per layer;
- the footer terrazzo, from 27 KB to about 7 KB per page with one path per colour.

## Accessibility

- `lang="tr"` on the page; foreign brand words carry their own `lang`.
- Skip link; visible focus ring (`--focus`, navy, 10:1 on paper); every colour pair used for text passes AA ([02](02-brand-system.md#2-colour)).
- The mobile menu is a native `popover`, the FAQ uses `<details>`, and the open/closed status is plain text.
- Decorative SVGs are `aria-hidden`. The map has a `<title>` and `<desc>`.
- `prefers-reduced-motion` respected.

## Build scripts

| Command | Does |
|---|---|
| `npm run dev` / `build` / `preview` | Astro |
| `npm run check` | Type-check (`astro check`); clean on 18.12.2026 |
| `npm run teyit` | Unconfirmed-facts report |
| `npm run deploy` | build + `wrangler deploy` (Workers Builds does this on push) |
| `npm run fonts` | Re-subset fonts from `@fontsource` (needs Python `fonttools` + `brotli`) |
| `npm run map` | Redraw the map: fetches the bounding box once from the OSM API, or pass a saved `.osm` file after `--` |
| `npm run og` | Re-render the three social cards (`public/og/*.jpg`) with Playwright, which is not in `package.json`: run `npm i --no-save playwright && npx playwright install chromium` first |

## Deploy

See [03 § Step 3](03-domain-dns-email.md#step-3--put-the-site-on-it-builder-15-min). In short:
1. Connect the repo in Workers Builds: build `npm run build`, deploy `npx wrangler deploy`.
2. Then uncomment `routes` in `wrangler.jsonc` for the custom domain.
3. Then uncomment `send_email` once the sending subdomain is onboarded.

Branch previews come free: Workers Builds gives each non-production branch a preview URL, `noindex` by default.
