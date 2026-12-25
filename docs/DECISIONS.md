# Decisions

Each entry is a **default** chosen while building, with the reason and the alternative. None is a rule. Change any of them, and if the change touches code, the "to change" line says where.

---

### D1 · Brand architecture and primary domain
**Default:** the house is **Luthier · Coffee & Workshop**, as printed on the cups. **Gitarabak** is the workshop line. The primary domain is **`luthier.coffee`**, and `gitarabak.com` redirects to `/atolye` once it's recovered.
**Why:**
- The owners already unified the place under "Luthier" on the cups and the box.
- `luthier.coffee` is unregistered and costs $37.20/yr at Cloudflare.
- `gitarabak.com` sits in an unknown GoDaddy and Cloudflare account, and launch shouldn't wait on recovering it.

**Alternative** (the domains research lane's pick): `gitarabak.com` as primary, with mail on it.
- For: it's older, it's a `.com`, and it may read more credibly to guitar brands.
- Against: it under-sells the café, and it can't be used until recovered.

**To change:**
1. `site` in `astro.config.mjs` and `url` in `src/data/site.ts`.
2. The emails in `site.ts`, and in `wrangler.jsonc` the `vars`, the commented `send_email` block and the commented `routes` pattern (the custom domain).
3. The domain in `ops/mta-sts/wrangler.jsonc` and the header comment in `ops/mta-sts/worker.ts`.
4. `public/.well-known/security.txt` and the `Sitemap:` line in `public/robots.txt`.
5. `brand/email-signature.txt` and `brand/email-signature.html`.
6. The `luthier.coffee` label in `worker/index.ts` (mail body) and in `scripts/build-og.mjs` (`<p class="url">`), then re-run `npm run og`.

`grep -rn luthier.coffee --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=docs .` should then come back empty.

### D2 · Register: *sen* for customers, *siz* for brands and legal text
**Why:** it's how a neighbourhood café and workshop talk to people, and how a business writes to another business.
**Alternative:** *siz* everywhere, safer but colder.
**To change:** the page copy, plus `informal` and `formal` in `ContactForm.astro`.

### D3 · No third-party scripts, including no Turnstile
**Default:** a honeypot plus a minimum fill time on the form; no CAPTCHA.
**Why:**
- It keeps the CSP at `'self'`.
- Turnstile reads browser characteristics, which goes against the privacy brief.

**If spam arrives:** a Cloudflare rate-limiting rule on `/api/form` first, Turnstile second.

### D4 · No analytics, no cookies
**Why:** a privacy-first brief, no consent banner needed, and nothing to disclose.
**Alternative:** Cloudflare Web Analytics.
- It's cookieless, free, takes minutes to set up, and can exclude EU visitors.
- KVKK's cookie guide doesn't cover beacons, so a lawyer should confirm the wording first.
- Don't "add site" in Web Analytics casually: it turns on automatic script injection.

### D5 · Mail on Google Workspace Business Starter
**Why:**
- It's priced in TRY (₺71.20/user/month on an annual plan). It isn't the cheapest: **Zoho Mail Lite** is US$1/user/month, annual only (about ₺51 at the TCMB rate of 51.32 on 18.12.2026). Zoho is the pick if every lira counts. Google wins on familiarity (the Gmail app is already on most phones) and on calendar and Drive in the same account, for about ₺20 more per person per month.
- Brands mostly run Google or Microsoft, so deliverability is good once aligned.
- Groups and aliases are free.
- The Turkish UI suits the owners.

**Alternative:** Proton Mail Essentials ($6.99/user/month). Swiss jurisdiction and zero-access storage, but no groups, about 5× the cost (about ₺359 against ₺71.20 per user per month), and desktop clients need the Bridge app.

**Not chosen:**
- **Yandex 360:** dearer, controlled by a Russian company, and a lapsed balance makes it read-only.
- **Free Gmail + Email Routing:** fails DMARC alignment.

**Worth knowing:** any foreign mail host is a KVKK Art. 9 transfer (see [06](06-legal-checklist.md) A5).

### D6 · Form mail from a subdomain (`bildirim.luthier.coffee`)
**Why:** onboarding a domain to Cloudflare Email Service adds `p=reject` DMARC if the domain has none. On a subdomain, that can't interfere with Workspace mail on the apex.
**To change:** `MAIL_FROM` and `allowed_sender_addresses` in `wrangler.jsonc`.

### D7 · Wrangler now, `cf` later
**Why:**
- Cloudflare's `cf` CLI reached 1.0 on 08.12.2026, ten days ago. Astro's Cloudflare adapter v15, which requires it, is seven days old.
- Cloudflare's own Workers Builds pages still describe Wrangler, and Wrangler gets 18 months of maintenance.
- A static site with one small Worker needs none of the adapter's features.

**When to switch:** once Workers Builds documents `cf`. `npx cf migrate --dry-run` shows the diff.

### D8 · Static Astro with no adapter, plus a separate Worker for `/api/*`
**Why:**
- Every page is prerendered, and static asset requests are free and unlimited.
- The Worker only runs for the form.

**Alternative:** `@astrojs/cloudflare` with an on-demand API route. That puts all of it in one project, but makes the whole build depend on the newest tooling (D7).

### D9 · Self-hosted, self-subset fonts instead of the Astro Fonts API
**Why:**
- Each face is cut to the letters Turkish and the site need, so the whole set is 129 KB.
- None of the faces has a ₺; the script takes that one sign from Vollkorn.

**Alternative:** the Fonts API (stable since Astro 6) with the Fontsource provider. It's simpler, but ships the full latin-ext range.

### D10 · Our own map from OpenStreetMap instead of a Google Maps embed
**Why:**
- No cookies and no third-party requests.
- It uses the site's palette, and it shows the ferry pier as the landmark.

**Trade-off:** it doesn't update by itself. Redraw with `npm run map` if the streets change. Links to Google, Apple and Yandex Maps sit next to it for directions.

### D11 · Prices hidden until confirmed
**Why:** wrong prices online are worse than none. The café's chalkboard was unreadable in the photos, and a workshop price depends on the instrument.
**To change:** add `fiyat:` to items in `menu.yaml`, or `baslangicFiyati:` to services.

### D12 · Unconfirmed facts are marked, not guessed (`teyit`)
**Why:** hours, services, the story and legal identity came from public listings and photos. The `teyit` list keeps every one of them visible until the owners confirm it.
**To change:** delete a line from `teyit` in `site.ts` once it's confirmed.

### D13 · Product checkout is a link, not a cart (for now)
**Default:** product cards show "Mesajla sipariş" (WhatsApp) until a `satinAl` URL exists; then "Satın al".
**Why:** zero fixed cost and no trackers on the site. It can grow into iyzico Link product links, and later a hosted shop ([05](05-commerce-roadmap.md)).

### D14 · Two Google profiles, one per brand
**Default:**
- Keep **Gitarabak** (workshop) and **Luthier** (café) as separate profiles at the same address.
- Fix Gitarabak's wrong *Depo* category.
- Claim the unclaimed Luthier listing.
- Each profile gets its own name, category, page (`/atolye` and `/`) and Instagram.

**Why:**
- Google allows separate profiles for brands that operate independently at one location, and forbids combining two brand names in one profile.
- Gitarabak already has eight 5-star reviews.
- A profile can only link one Instagram account.

**Condition:** the café's name is on permanent signage.
**Alternative:** one profile named Luthier, with the workshop as an additional category ([08](08-local-presence.md)).

### D15 · The floor is traced, the layout is ours
**Default:** the stones on the site have the real outlines, sizes, colours and proportions of the shop's terrazzo, but our own arrangement.
**Why:**
- The floor turned out to be printed tile in two patterns. The pattern belongs to the tile maker; stones of a colour and shape don't.
- The palette follows the floor, so mustard and mint left the stones: they are in the room, not in the floor.

**To change:** colours in `tokens.css`; how many stones of which colour, and which tiles, in `scripts/build-floor.mjs`.

### D16 · Things to touch behave like objects in the room
**Default:** buttons are glazed tiles set in a wall, fields are bays with the tile missing, a stone marks the current or chosen thing, cards are paper tags on a string ([02](02-brand-system.md#how-things-behave)).
**Why:** the brief asked for tactile and physical. One small set of objects with fixed rules keeps that from turning into effects.
**Alternative:** flat buttons and borders, quieter and more ordinary.
**To change:** the tiles, bays and stones in `src/styles/global.css`; the joint is `--joint`, the timings `--press` and `--release`.

### D17 · The forms open WhatsApp until the mail works
**Default:** with `email.enabled: false` the form writes the visitor's WhatsApp message and no `@luthier.coffee` address is shown.
**Why:** the site can go live before the mailboxes without a form that fails or an address that bounces. It also keeps what people write off our server.
**Depends on:** 0532 620 10 80 being on WhatsApp, which nobody has confirmed (`teyit: whatsapp`).
**Alternative:** launch the site and the mail together, or show only the phone number until then.
**To change:** `email.enabled` in `src/data/site.ts`.

### D18 · What nobody confirmed is left out, not guessed
**Default:** the café's hours stay off the site while `hours.cafe` in `site.ts` is empty, and the KVKK transfer guarantee while its line is in `teyit`. D12 marked such things for us; this keeps them from visitors too.
**Alternative:** show the workshop's hours for the café as well. It's one room, so they may well be right.
**To change:** fill in `hours.cafe`; delete the `kvkk.aktarim` line.

### D19 · What has to be settled before going public
**Default:** `launchBlockers` in `site.ts`: the WhatsApp number, the legal name, the transfer clause, consent from the people in the photos, and the owners' yes to the story and the list of services. `npm run yayin` checks them.
**Why these:** each is either a legal duty or a statement in the owners' name. Prices, menu details and the shop can follow.
**To change:** edit the list.

### D20 · Terracotta and pistachio share the work
**Default:** terracotta is what you do, the same tile in every room. Pistachio is what goes with it and what is chosen. Clay, the thinned terracotta, is the ground of the forms; thinned pistachio is the café and the footer.
**Why:** they asked for pistachio back, blended with the terracotta. Which colour does which job is our reading of that.
- The floor stays as traced: it has olive stones, no pistachio ones.

**Alternative:** pistachio only in the café.
**To change:** `--action`, `--secondary`, `--selected` and the `--terakota` and `--fistik` tones in `src/styles/tokens.css`.

### D21 · The lettering comes from the cup, the buttons from the wall
**Default:** three related serifs, Libre Caslon Condensed, Besley and Libre Caslon Text, in upper and lower case. Buttons are glazed tiles in the wall behind the bar, terracotta and pistachio in one bed ([02](02-brand-system.md#3-type)).
**Why:** they said the button lettering looked like "very usual generic AI website slop", and it did: a soft serif, a neutral sans and a typewriter face in small spaced capitals is the stock kit of 2025. The shop already owns a letter (the sticker) and a wall (the tiles), so both came from there.
- Five directions were built on the real pages and judged blind against the old one by two reviewers (AI, not people). Both put the same lettering first. Its button shape, a ticket with scooped corners, looked like costume, so the tiles of another direction replaced it.
- Small lines above headings, codes on the tags, arrows on the buttons and capitals went with it.

**Alternative:** the ticket version, or a painted-sign version with the script of the yellow box, once the owners send the drawing of it.
**To change:** `--font-*` in `src/styles/tokens.css`, `scripts/build-fonts.py`, and the tiles in `src/styles/global.css`.
