# 04 · Website

A static Astro site on Cloudflare Workers with Static Assets, plus one small Worker for the forms. No database, no CMS, no analytics, no cookies, no third-party requests. Everything the owners edit is a plain file.

## Stack (versions as of 18.12.2026)

| Part | Choice | Why |
|---|---|---|
| Framework | **Astro 7.5.2**, static output, no adapter | Every page is prerendered HTML; nothing renders at request time |
| Hosting | **Cloudflare Workers + Static Assets** | Cloudflare now points new projects at Workers rather than Pages. Static asset requests are **free and unlimited**; only `/api/*` runs the Worker ([docs](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)) |
| Tooling | **wrangler 4.176.0** (`send_metrics: false`) | Cloudflare's new `cf` CLI went GA on 08.12.2026, ten days ago. Workers Builds docs still describe Wrangler, and Wrangler gets 18 months of maintenance. `npx cf migrate --dry-run` previews the switch whenever we want it. See D7. |
| Images | `astro:assets` + sharp 0.35.6 at build | AVIF + WebP + JPEG, sized per breakpoint, EXIF stripped |
| Fonts | Self-subset woff2 (`scripts/build-fonts.py`): Libre Caslon Condensed, Libre Caslon Text, Besley | 129 KB with Turkish; nothing from Google |
| Content | Astro content collections (`glob` / `file` loaders, Zod 4 schemas) | Services, menu, beans and products are Markdown/YAML files that fail the build if malformed |
| Node | 22 (`.nvmrc`) | Astro 7 needs ≥ 22.23.4 |

## Pages

| Path | Page | Lane room |
|---|---|---|
| `/` | Home: hero, the two lanes, "İkisi de ayar işi", map and hours | mixed |
| `/atolye` | Workshop: services, process, FAQ (+ FAQPage JSON-LD), intake form `#on-kayit` | charcoal |
| `/kahve` | Café: menu from `menu.yaml` (+ Menu JSON-LD), beans when listed | pale pistachio |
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
| Products | `src/content/urunler/*.md`. `durum: stokta` + `satinAl:` URL → "Satın al"; without the URL → "Mesajla sipariş". `gorsel` (a photo in `src/assets/`) replaces the drawing. Coffee bags: fill `gramaj`, `kayitNo`, `sorumlu` before `stokta` (docs/06 B13) |
| Photos | `src/assets/photos/` (JPEG, sRGB). The build makes all sizes |
| Colours, type, spacing | `src/styles/tokens.css`. The floor redraws itself in the new colours at the next build; then run `npm run og` and `npm run icons` for the social cards and icons |
| How tiles, bays, stones and tags behave | `src/styles/global.css` ([02](02-brand-system.md#how-things-behave)) |
| Switch the forms from WhatsApp to e-mail | `email.enabled` in `src/data/site.ts` (see [Forms](#forms)) |

Then `npm run build`, or push to `main` and Workers Builds deploys.

## Code conventions

- **One language.** Identifiers, classes and files are in English. Turkish stays in the copy, URLs, content fields, palette names (`--kiremit`), the legal fields, and the commands `teyit`, `yayin` and `onizleme`.
- **Comments say why, not what**, in a line or two: a browser bug, a legal reason, a link to another file.
- **Where things go.** Shared logic in `src/lib`, scripts over about 25 lines in `src/scripts`, facts in `src/data/site.ts`. Colours come from `tokens.css`; components use its roles (`--action`, `--surface`) rather than the palette where one fits.
- **Formatting** is Prettier's: `npm run format`. Python follows `ruff format --line-length 100`.

## The teyit system

Anything not confirmed by the owners is listed in `site.ts → teyit` with a note in Turkish. Pages mark the spot with `markTeyit('key')`.

- **`npm run dev`**: unconfirmed spots get a dashed outline, with the note as a tooltip.
- **`npm run teyit`**: prints the list, where each key is used, draft content, and empty legal fields. A star marks what has to be settled before going public. `--strict` exits non-zero while anything is open.
- **`npm run yayin`**: only the starred items, the legal fields, and whether the mail switch and the Worker's mail binding agree. Exits 1 while something is left. `npm run deploy` runs it first; `npx wrangler deploy` skips it, for a trial on `workers.dev`.
- **Production builds** show none of the outlines.

Two of them also decide what visitors see:

| While | The site |
|---|---|
| `site.hours.cafe` is empty | gives no café hours, tells people to call before coming, shows the workshop's status in the header (and says it is the workshop's), and leaves café hours out of the structured data |
| `kvkk.aktarim` is in the list | describes the transfer abroad in `/kvkk` but doesn't claim the standard contract |

Once the café's hours are confirmed, fill in `hours.cafe` and delete its line.

## Forms

One component (`ContactForm.astro`) serves three topics. Customers get *sen* labels; brands get *siz*. The job picked on a workshop card ("Bu iş için yaz") travels along as a tag (`job`). `site.email.enabled` in `site.ts` decides where a form goes.

**`enabled: false`, as now.** The mailboxes don't exist, so no `@luthier.coffee` address is printed anywhere, and the form writes the visitor's WhatsApp message for them: *"Merhaba, ben Ayşe. … İş: Perde işleri · Enstrüman: Bas gitar"*. On a phone it opens the app, on a computer a new tab. Nothing is sent to this site and the visitor presses send themselves. Without JavaScript the form steps aside for a WhatsApp link and the phone number. `/kvkk` describes this version.

**`enabled: true`**, once the inboxes and the mail binding exist ([03](03-domain-dns-email.md) step 6):

```
browser ── POST /api/form ──▶ Worker (worker/index.ts)
                               ├─ honeypot "website" filled or sent < 2.5 s → fake success, nothing sent
                               ├─ "okudum" box missing / required field empty → error
                               ├─ route by topic: general → merhaba@ · workshop → atolye@ · partnership → isbirligi@
                               └─ env.MAILER.send({ from: form@bildirim…, to, replyTo: visitor's e-mail if given, subject, text })
```

- **With JavaScript**: missing fields get a note in the page's own words, the form submits inline, the button stays pressed while it sends, and the result shows in place.
- **Without JavaScript**: the browser checks the required fields itself, then it posts normally and redirects to `/tesekkurler`, or to `/hata` if a check fails.
- If the visitor left only a phone number there is no Reply-To. Call or WhatsApp them: replying goes to `form@bildirim…`, which has no inbox.
- The site stores no form content. The Worker caps the body at 20 KB (also for chunked requests with no length), strips control characters, and limits each field's length.
- No Turnstile or other third-party script (D3). If spam gets through, add Cloudflare's rate limiting on `/api/form` first, Turnstile second.

**Tested locally** in `wrangler dev` with the production headers:

| Case | Result | Tested |
|---|---|---|
| WhatsApp mode: desktop, phone, without JavaScript | the right text, new tab / same tab / links instead of the form | 22.12 |
| Valid intake, with a job picked | 200, mail to `atolye@` with the job, Reply-To and Turkish intact | 22.12 |
| No-JS post | 303 → `/tesekkurler` | 22.12 |
| Honeypot / too fast | 200 / 303, no mail | 18.12 |
| Missing "okudum" / missing brand on İş birliği | 400 with a Turkish message | 18.12 |
| GET, unknown `/api/x` | 405, 404 | 18.12 |
| Unknown page, `/menu`, `/shop` | 404 page, 302 → `/kahve#menu`, 301 → `/dukkan` | 22.12 |
| Security headers | present, nothing blocked on any page | 22.12 |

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

## Performance (measured 24.12.2026, local preview)

What a first visit downloads, scrolled to the bottom, text files compressed the way Cloudflare does (Brotli):

| Page | Phone (390 px, 3×) | Desktop (1440 px) |
|---|---|---|
| `/` | 741 KB | 500 KB |
| `/atolye` | 297 KB | 375 KB |
| `/kahve` | 451 KB | 367 KB |
| `/hikaye` | 461 KB | 429 KB |
| `/dukkan` | 156 KB | 156 KB |
| `/isbirligi` | 154 KB | 154 KB |
| `/iletisim` | 169 KB | 170 KB |

- 106–126 KB of that is fonts and about 16 KB is the floor, both downloaded once and cached for every page. The rest is mostly photos (AVIF).
- Scripts are inlined in the page and small; there is no framework in the browser.
- Layout shift stays under 0.05 on every page at 390 and 1440 px with the fonts held back 1.5 seconds (0.1 is the limit for "good"). Until our fonts arrive the page uses fonts the device already has, stretched to the same width (`src/styles/fonts-fallback.css`), so text barely moves when they do.
- On the home page only the first photo loads at once; the second waits, which brought the first one in about 0.6 s sooner on a slow phone connection.
- The map is an inline SVG of about 22 KB compressed, on `/` and `/iletisim`.

## Accessibility

- `lang="tr"` on the page; foreign brand words carry their own `lang`.
- Skip link; visible focus ring (`--focus`, the deep teal, 11.5:1 on paper; pale on charcoal); every colour pair used for text passes AA ([02](02-brand-system.md#2-colour)).
- The mobile menu is a native `popover`. In browsers without it a script opens the same sheet, and without the script the links wrap under the name. The FAQ uses `<details>`, and the open/closed status is plain text.
- Decorative SVGs are `aria-hidden`. The map has a `<title>` and `<desc>`.
- `prefers-reduced-motion`: nothing travels, swings or slides. Forced colours: the edges that shadows draw become borders.
- Every stop on the 8 test pages was tabbed through on 22.12.2026 at 390 and 1280 px: each shows a focus ring and none hides under the header.

## Older browsers

The build aims at Chrome 90, Safari 15 and Firefox 102 (`cssTarget` in `astro.config.mjs`). These look harmless and aren't:

- No `@starting-style` in any stylesheet. With it in the shared one, Chrome 117 to 121 crash on the second page. Use a keyframe.
- Don't put a transition on a custom property such as `--y`. Safari 16.4 to 18.4 miscalculate the font size while it runs, and the button shrinks away from the finger. Move `transform` and `box-shadow`.
- Don't size a grid column by text (`auto`) where the text can break. Safari 18 and later keep the width from before the font arrived. Use flex, as the coffee menu does.
- No `color-mix()` in a declaration that also has a `var()`. Browsers without it (Chrome before 111, Safari before 16.2, Firefox before 113) accept the line and then drop the whole property, and a plain line above it doesn't help. Write the mixed colour out.
- `:has()` only as an extra (missing in Chrome before 105 and Firefox before 121). What it shows needs a second sign, like the stone in the chosen instrument.
- An absolutely placed `<input>` needs its own `width` and `height`; `inset: 0` doesn't stretch it, and its focus ring collapses to a bar.

**Testing in the old browsers.** They come from hosts the cloud environment allows, into a temporary folder: Safari's engine as `webkit2gtk-driver` from the Ubuntu archives, one `debootstrap` per release (22.04 has 2.36, 24.04 has 2.44, 25.04 has 2.48); Firefox as conda-forge packages with `geckodriver`; old Chrome from Google's Chromium snapshots and Chrome for Testing. On Linux, WebKit 2.36 ignores the weight of variable fonts; Safari doesn't.

## Build scripts

| Command | Does |
|---|---|
| `npm run dev` / `build` / `preview` | Astro |
| `npm run check` | Type-check (`astro check`) |
| `npm run format` | Format the code with Prettier |
| `npm audit` | On 24.12.2026: 5 warnings (2 high), all one chain, the SVG tool Astro uses while building. Nothing of it reaches visitors, and it only reads our own drawings. npm's only offer is going back to Astro 5: don't; update Astro when it moves |
| `npm run teyit` | Unconfirmed-facts report |
| `npm run yayin` | What is left before going public; exits 1 while something is |
| `npm run onizleme` | Build the test site into `dist-preview`; with `-- --gonder` also put it online ([below](#the-test-site)) |
| `npm run deploy` | `yayin`, build, `wrangler deploy` (Workers Builds builds and deploys on push, without the `yayin` check) |
| `npm run floor` | Draw the floor from the traced stones and the palette, and the tiled wall for `/kahve`. Runs by itself before `dev`, `build` and `og`; the drawings are not in git |
| `npm run icons` | Redraw the favicon and app icons (needs Python `fonttools` + `brotli`) |
| `npm run fonts` | Re-subset fonts from `@fontsource` (needs Python `fonttools` + `brotli`) |
| `npm run map` | Redraw the map: fetches the bounding box once from the OSM API, or pass a saved `.osm` file after `--` |
| `npm run og` | Re-render the three social cards (`public/og/*.jpg`) with Playwright, which is not in `package.json`: run `npm i --no-save playwright && npx playwright install chromium` first |

## The test site

A copy for looking at before the domain exists: <https://robcoterminal.github.io/luthier-coffee/>, on GitHub Pages, served from the `gh-pages` branch.

- `npm run onizleme -- --gonder` builds it and replaces what is online. It doesn't follow `main` by itself.
- It says it is a test at the top of every page, asks search engines to stay away, and leaves out the KVKK and cookie pages, which are drafts. Anyone with the link can open it.
- Every address inside is relative, so the folder also runs from any other host.
- To take it down, delete the `gh-pages` branch. Do that when the real site goes up.

## Deploy

See [03 § Step 3](03-domain-dns-email.md#step-3--put-the-site-on-it-builder-15-min). In short:
1. Connect the repo in Workers Builds: build `npm run build`, deploy `npx wrangler deploy`.
2. Then uncomment `routes` in `wrangler.jsonc` for the custom domain.
3. Then uncomment `send_email` once the sending subdomain is onboarded, set `email.enabled: true`, send a test form of each kind, and delete the `email` line from `teyit`.

Branch previews come free: Workers Builds gives each non-production branch a preview URL, `noindex` by default.
