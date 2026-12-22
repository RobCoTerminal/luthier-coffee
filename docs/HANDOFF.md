# Handoff

**As of 22.12.2026. Start here.** This page says where things stand; the numbered docs hold the detail.

## In one paragraph

This is the website, brand system and launch plan for **Luthier** (café) and **Gitarabak** (guitar workshop), two trades in one room in Bostanlı, İzmir. The site is built, reviewed and pushed. **It is not live**: no domain, no hosting account and no mailboxes exist yet. The next job is a design and interaction pass (below), then closing the gaps that keep it from being published.

## What was asked for

In the words of the person running the project.

**The whole project (18.12.2026):**
> "a website that showcases both for the guitar workshop, guitar atelier, luthier angle, and also their cafe and coffee angle"
>
> "They want to potentially in the future sell coffee beans, potentially sell merch"
>
> "a branded email to some companies for potential collaborations, guitar brands, music brands, coffee brands"
>
> "extremely tasteful that fits this blend that they're going for: music, workshop, guitar, and cafe, with their passions for all, and carry a high production quality with extreme attention to cohesive systems and detail"
>
> "perfectly organic, natural, correct, and grounded Turkish language"
>
> "I am planning to get the domain from Cloudflare and continue the systems from there"

**The current job (22.12.2026), not started:**
> "I really liked that colorful stone-like small bits you put in that top bar. It's kind of like reflecting the floor tiles. It's a very nice touch, and the color and aesthetic and design working around that with the color palettes, they are very important, and let's make sure we refine them. Everything is looking nice so far."
>
> "Let's refine health and quality check with the menu, UI and UX elements, all done very tasteful, very aesthetic, unique, tactile and physical feeling, and good taste while a user engages with them, both on mobile devices as well as desktop, computer, web."
>
> "Let's bring everything fully ready to a state where it can be attached to a domain and published as soon as ready."

**Decided by them:** domain and systems on Cloudflare; the repo is public; the first push went straight to `main` with no pull request; the two Google Maps links are the same place.

**Not decided by them:** everything in [DECISIONS](DECISIONS.md). Those are defaults picked while building, and nobody has ruled on them yet.

## Where things stand

| Area | State |
|---|---|
| Website | 12 pages in Turkish, on `main`. Not deployed |
| Form Worker | Built. The mail binding in `wrangler.jsonc` is commented out until the sending subdomain exists, so **a form sent today would show the error message** |
| Domain | `luthier.coffee` was unregistered on 18.12.2026. `gitarabak.com` is registered to 23.11.2028 in a GoDaddy and Cloudflare account nobody has identified |
| Mail | Nothing set up. The site already prints `merhaba@`, `atolye@`, `isbirligi@` and `kvkk@luthier.coffee`, which don't exist yet |
| Cloud environment | `luthier-coffee`, tied to this repo. Its network is limited to code hosts, package registries and `api.openstreetmap.org`, so scripts can't fetch most other sites. Its setup script runs `npm ci` |
| Design pass of 22.12 | Asked for, not started. The only changes made on 22.12 are to this page, the README and one line each in [02](02-brand-system.md) and [04](04-website.md) |
| Where files are | The map of the repo is in the [README](../README.md#layout). Facts live in `src/data/site.ts`, page text in `src/pages/` and `src/content/` |

## Next, in order

### 1. The design and interaction pass

Start by looking: run the site, then compare the chips with the real floor in `src/assets/photos/atolye-salon.jpg` and `kahve-tezgah.jpg`.

**Which "top bar".** The stone chips (`Terrazzo.astro`) appear in two places: a 120 px band **across the top of the footer** on every page (`Footer.astro`, `.ftr__floor`), and the picture panels on the `/dukkan` cards. The header has none. The reading here is that they mean the footer band. If they meant the header, that is a request to bring the chips up there.

**What exists today**, as a starting point:
- **Palette.** Tokens are in `src/styles/tokens.css`, sources and contrast in [02](02-brand-system.md) §2. The chip colours are typed straight into `Terrazzo.astro` instead of using the tokens, and the pale blue `#6C8FB5` has no token.
- **Menu.** On desktop, a text nav with a sliding underline. Under 56rem, a full-screen sheet that opens and closes with no transition (`Header.astro`).
- **Touch and press.** Buttons rise 1 px on hover and settle on press. Links and the nav change their underline. The two home cards zoom their photo slowly. The FAQ "+" turns. The tag cards (`Etiket.astro`), form fields and menu button have no press state, and hover styles aren't limited to devices that hover.

**Left open by the 18.12 review**, because they are matters of taste and belong in this pass:
- Some text is very small: the header descriptor (about 8.5 px) and a few mono captions (10–12 px).
- The chip panels on `/dukkan` can read as missing photos.
- The offers on `/isbirligi` sit in the charcoal workshop room, though they speak for both trades.
- The green "open" dot in `OpenStatus.astro` isn't a palette colour.
- The two home cards stack on tablets.
- The consent checkbox in the form is small (about 13.5 px).

Keep what the review fixed: focus stays inside the open menu, no sideways scroll at 320 px, text contrast of at least 4.5, `prefers-reduced-motion` respected, fonts never inlined (the CSP blocks them). If the palette changes, update the contrast table in [02](02-brand-system.md) §2 and re-render the social cards (`npm run og`).

### 2. What still blocks publishing, on the build side

- `/kvkk` prints "(işletme unvanı eklenecek)" to visitors until the legal name is filled in.
- **The café's hours are a guess** (the workshop's hours), and the live build shows them as fact. Only the dev build marks unconfirmed items.
- Decide how the forms and the `@luthier.coffee` addresses behave if the site goes live before the mail does: hold them back, or launch both together.
- Test on a real iPhone and a real Android phone.
- Measure page weight again; the figures in [04](04-website.md) are from before the review fixes.

### 3. Launch

The runbook is [03](03-domain-dns-email.md): account and domain (steps 1–2), hosting (3), mail and DNS (4–5), form mail (6), MTA-STS (7), recovering `gitarabak.com` (8). Then the Google listings ([08](08-local-presence.md)). İYS registration comes before any brand outreach ([07](07-collaborations.md)).

## Checked, and not checked

**Checked on 22.12.2026:** `npm run check` and `npm run build`: no errors, 12 pages.

**Checked on 18.12.2026**, with no code changed since:
- Four reviews (Turkish, code and security, accessibility and design, docs), each re-checked by a second reviewer. Every confirmed finding was fixed.
- The form Worker in `wrangler dev`: valid posts, bot traps, missing fields, an oversized body, with and without JavaScript.
- In headless Chromium with the production headers: all fonts load, no console errors, no sideways scroll at 320 px, the form sends, the mobile menu keeps focus.
- No secrets, personal names or private e-mail addresses in the files.

**Not checked:**
- Any real phone, and Safari or Firefox at all.
- Anything on Cloudflare itself: deployment, headers, real mail delivery.
- The environment's setup script in a fresh session (it was only run by hand).
- Instagram content (every request was rate-limited), menu prices, and whether `luthier.coffee` is priced as a premium name.
- Whether Cloudflare and Google will sign the KVKK standard contract.

## Waiting on people

**The person running the project:**
- Confirm which "top bar" was meant, if the reading above is wrong.
- Keep the repo public, or make it private. The cost tables, legal to-dos and the `gitarabak.com` recovery plan are readable by anyone.

**The owners:**
- **By 31.12.2026, if they want trademarks:** filing before then pays the 2026 application fees. The suggestion is Luthier in class 43 and Gitarabak in 37, after a free similarity search ([06](06-legal-checklist.md) C11).
- The facts listed by `npm run teyit` (14 items), including café hours, WhatsApp, services, menu, the story, photo consent, and whether anything in `/dukkan` is already on sale.
- Legal form (*esnaf* or *tacir*), legal name and tax details, and which of the two addresses goes on invoices.
- The Cloudflare account and the domain, in their own name.
- Name and domain (D1), mail host and number of seats (D5), café prices (D11).
- Music policy and guest Wi-Fi ([06](06-legal-checklist.md) C2, C5).

## Running and testing it

```
npm ci
npm run dev                      # localhost:4321, unconfirmed items outlined
npm run teyit                    # open items
npm run check && npm run build
```

- **`npm run dev` and `preview` don't apply `public/_headers`.** To test with the real security headers and the form, build, then run `npx wrangler dev` with a copy of `wrangler.jsonc` that has the `send_email` line uncommented. Mail is written to a local file, not sent. This is how the font bug was found.
- Claude's cloud container already has Playwright and Chromium (`require('playwright')`); don't install them again.
- **The repo is public.** Keep people's names, private addresses and anything the owners told you in confidence out of files and commit messages.

Prices, fees and legal points were researched on 18.12.2026, with sources in each doc. Many change on 1 January, so check again before anyone pays or signs.
