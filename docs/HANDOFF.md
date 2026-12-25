# Handoff

**As of 25.12.2026. Start here.** This page says where things stand; the numbered docs hold the detail.

## In one paragraph

This is the website, brand system and launch plan for **Luthier** (café) and **Gitarabak** (guitar workshop), two trades in one room in Bostanlı, İzmir. The site is built, designed, reviewed and pushed, and a [test copy](https://robcoterminal.github.io/luthier-coffee/) is online for the owners to look at. **The real site is not live**: no domain, no hosting account and no mailboxes exist yet. Nothing on the build side holds it back. What's left is a look on real phones, six answers from the owners (`npm run yayin`) and a Cloudflare account. One date is close: **31.12.2026**, if the owners want trademarks at this year's fees.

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

**The design pass (22.12.2026), done:**
> "I really liked that colorful stone-like small bits you put in that top bar. It's kind of like reflecting the floor tiles. It's a very nice touch, and the color and aesthetic and design working around that with the color palettes, they are very important, and let's make sure we refine them. Everything is looking nice so far."
>
> "Let's refine health and quality check with the menu, UI and UX elements, all done very tasteful, very aesthetic, unique, tactile and physical feeling, and good taste while a user engages with them, both on mobile devices as well as desktop, computer, web."
>
> "Let's bring everything fully ready to a state where it can be attached to a domain and published as soon as ready."

"Top bar" means the band of chips **across the top of the footer**: "I love that touch, so build from it."

**The test link (22.12.2026), done:**
> "create a test link for me to send it to the shop owner guy. Make sure that it works on every browser. A brief, light test link to just see the visuals and get a feeling of the website before it's attached to the domain and other things are made."

**Pistachio (22.12.2026), done:**
> "there was some versions previously with pistachio color as well in the UI elements. That was also nice. Didn't mean the terracotta version to replace it altogether, but maybe make a well aesthetic, beautiful style and well balanced blend."

How the two colours share the work: [02](02-brand-system.md#2-colour), D20.

**The lettering and the buttons (22.12.2026), done; they haven't said yet what they think of the result:**
> "Some of the UI element fonts, such as the buttons, look terrible. They look like very usual generic AI website slop. Let's refine and dive deeper into the style, aesthetic, and the best blend of user enjoyment, visual cohesion."

What came of it: [02](02-brand-system.md#3-type), D21.

**The code cleanup (25.12.2026), done:**
> "Clean up the repo, kill redundancy, make it perfectly clean, expert, professional, industry standard as if it was written by a senior software engineer. Make sure every code work commentary is minimal, clean, sleek."

The site looks and works as before; the code behind it was rewritten. How it's written now: [04](04-website.md#code-conventions).

**Decided by them:** domain and systems on Cloudflare; the repo is public; work goes straight to `main`, no pull requests; the two Google Maps links are the same place. When browser tests ran past an hour and a half: "Maybe it's good to just wrap it up if it's good enough."

**Not decided by them:** everything in [DECISIONS](DECISIONS.md). Those are defaults picked while building, and nobody has ruled on them yet.

## Where things stand

| Area | State |
|---|---|
| Website | 12 pages in Turkish, on `main`. Not deployed |
| Test site | <https://robcoterminal.github.io/luthier-coffee/>, 8 pages, for the owners to look at. Updated from `main` on 25.12.2026. It doesn't follow `main` by itself: `npm run onizleme -- --gonder` updates it ([04](04-website.md#the-test-site)). Whether the link has gone to the owner isn't recorded here |
| Design | The floor is the shop's own, the lettering follows the cup sticker, and buttons are glazed tiles like the wall behind the bar ([02](02-brand-system.md#how-things-behave)). Colours and type are in `src/styles/tokens.css`, behaviour in `src/styles/global.css`, fonts in `src/assets/fonts/`, the drawn floor and wall in `src/assets/floor/` (generated, not in git). Choices behind it: D15, D16, D20, D21 |
| Wording | Changed with the buttons on 22.12.2026: most small labels above headings are gone, so are the tag codes and two lines that repeated their titles, and a few button labels are new (*Kahveye geç*, *Menüye bak*, *Yol tarifi*). All page text is still ours until the owners say yes |
| Forms | Open the visitor's WhatsApp with the message written, because no mailbox exists. One switch turns them into e-mail ([04](04-website.md#forms)). The Worker for that is built and tested |
| Café hours | Not shown until confirmed. The site says to call first |
| Domain | `luthier.coffee` was unregistered on 18.12.2026. `gitarabak.com` is registered to 23.11.2028 in a GoDaddy and Cloudflare account nobody has identified |
| Mail | Nothing set up. No `@luthier.coffee` address is printed on the site for now |
| Cloud environment | `luthier-coffee`, tied to this repo. Its network is limited to code hosts, package registries and `api.openstreetmap.org`, so scripts can't fetch most other sites. Its setup script runs `npm ci` |
| Repo history | Commit IDs changed on 22.12.2026. A clone from before that needs to be made again. Names in the code changed on 25.12.2026, so commit messages from before use the old ones |
| Where files are | The map of the repo is in the [README](../README.md#layout). Facts live in `src/data/site.ts`, page text in `src/pages/` and `src/content/` |

## Next, in order

### 1. The test site on real phones

Browsers were tested on a server, not on phones, and a test browser can't show how a tile feels under a finger. Open the [test site](https://robcoterminal.github.io/luthier-coffee/) on an iPhone and an Android phone, in the shop if possible, and hold it against the real floor, wall and cup. Look at: the tiles going in under a finger, the menu opening and closing, swiping the job tags on `/atolye`, a form opening WhatsApp, the strings under a finger. Fix what turns up, then `npm run onizleme -- --gonder`.

### 2. Six answers from the owners

Send them the test link and ask. `npm run yayin` prints the list: is 0532 620 10 80 on WhatsApp, the legal name and tax details, the KVKK contract for data going abroad, consent from the people in the photos, and a yes to the story and to the list of services. Delete each line from `teyit` in `src/data/site.ts` as it's settled. The list is a default (D19).

### 3. Launch

The runbook is [03](03-domain-dns-email.md): account and domain (steps 1–2), hosting (3), mail and DNS (4–5), form mail (6), MTA-STS (7), recovering `gitarabak.com` (8). Then the Google listings ([08](08-local-presence.md)). İYS registration comes before any brand outreach ([07](07-collaborations.md)).

## Checked, and not checked

**The code cleanup** (25.12.2026), old build against new, in today's Chromium:
- Computed style, position and text of every element on all 12 pages, in 128 views: six widths, pressed, focused, under a pointer, with the menu open, in forced colours. Nothing moved or changed colour. The same with the forms on e-mail.
- The phone menu, the forms, the job tags, the strings, the paper tags and the questions behave the same; so does every page without JavaScript.
- The Worker, in `wrangler dev`: the same answers and mails for 19 kinds of form post, and the same headers and redirects.
- The fonts, map, icons, social cards and floor drawings come out the same from the rewritten scripts.
- The same behaviour test in Chrome 90, old against new: no difference.

**The design** (22.12.2026, before the cleanup, unless a date says otherwise):
- `npm run check` and `npm run build`: no errors, 12 pages.
- In Chromium, the 8 test pages at 320, 390, 768, 1024, 1366 and 1920 px: no sideways scroll, no page errors, no text under 4.5:1, no headline lines touching. Text at 150% and 200% on a phone: nothing cut off or covered.
- Real tasks by touch at 390, 360 and 320 px: the phone menu, booking a job from a tag, changing the instrument, sending an empty form, the questions.
- Every control at 390 px in Safari's engine 2.36, 2.40, 2.46 and 2.48 (about Safari 15.4 to 18) and in Chrome 90, 109 and 158; the phone menu in Firefox 115 and 162. In the same four Safari engines, a first visit with slow fonts on seven pages: nothing moves when the letters arrive.
- 24.12.2026: download sizes and layout shift measured again ([04](04-website.md#performance-measured-24122026-local-preview)).
- Keyboard tour at 390 and 1280 px, high contrast mode and the look of the e-mail form in every state: checked by a reviewer just before the last round of fixes, not repeated after it.
- The opening of `/kahve` changed after the browser run. It was looked at again in Safari's engine 2.36 and 2.48 and in Chromium only.
- Two oddities that aren't faults of the site: one tap on the row of stones on `/atolye` was missed in 2.36 while four engines ran at once, then worked 12 times out of 12; and the Linux build of 2.36 ignores the weight of variable fonts, so button letters look thin there.

**Checked before the new lettering and not repeated:**
- `wrangler deploy --dry-run`, the forms in both modes under the production security headers, with and without JavaScript, and the Worker's bot traps and size limits ([04](04-website.md#forms)).
- Safari's engine 2.38, 2.42, 2.44 and 2.52, Chrome 117, 120 and 121 from page to page, and full pages in Firefox 102 to 162.

**Reviews:** all by AI. Four of the design pass and three of the lettering and tiles; what held up is fixed.

**Not checked:**
- The rewritten scripts in Safari's engine and in Firefox.
- Any real phone, Safari itself (only its engine), and the browsers inside WhatsApp, Instagram and Samsung phones.
- The new version at desktop width in older browsers, apart from `/kahve`.
- Browsers older than those above. Chrome 80 and Firefox 78 open the site but it looks wrong in places.
- Anything on Cloudflare itself: deployment, headers, real mail delivery.
- Whether the number is on WhatsApp. The tests stop at the address the form opens.
- The new wording of `/kvkk` with a lawyer.
- The environment's setup script in a fresh session (it was only run by hand).
- Instagram content (every request was rate-limited), menu prices, and whether `luthier.coffee` is priced as a premium name.
- Whether Cloudflare and Google will sign the KVKK standard contract.

## Waiting on people

**The person running the project:**
- Try the test site on a phone and say what feels wrong (Next, 1), and what they think of the new lettering and tiles.
- Send the link to the owner.
- Keep the repo public, or make it private. The cost tables, legal to-dos and the `gitarabak.com` recovery plan are readable by anyone. Making it private may also take the test site down, because GitHub Pages for private repos needs a paid plan.

**The owners:**
- **By 31.12.2026, if they want trademarks:** filing before then pays the 2026 application fees. The suggestion is Luthier in class 43 and Gitarabak in 37, after a free similarity search ([06](06-legal-checklist.md) C11).
- The facts listed by `npm run teyit` (14 items), including café hours, WhatsApp, services, menu, the story, photo consent, and whether anything in `/dukkan` is already on sale.
- Legal form (*esnaf* or *tacir*), legal name and tax details, and which of the two addresses goes on invoices.
- The original drawings of the cup sticker and of the *Luthier* script on the yellow box, as vector files. The site's wordmark is a stand-in for the sticker (`src/components/Wordmark.astro`), and the script is best used once, large, from the real drawing.
- The Cloudflare account and the domain, in their own name.
- Name and domain (D1), mail host and number of seats (D5), café prices (D11).
- Music policy and guest Wi-Fi ([06](06-legal-checklist.md) C2, C5).

## Running and testing it

The commands are in the [README](../README.md) and, in full, in [04](04-website.md#build-scripts).

- **`npm run dev` and `preview` don't apply `public/_headers`.** To test with the real security headers and the form, build, then run `npx wrangler dev` with a copy of `wrangler.jsonc` that has the `send_email` line uncommented. Set `email.hazir: true` in the copy too, or the forms go to WhatsApp. Mail is written to a local file, not sent.
- Claude's cloud container already has Playwright and Chromium (`require('playwright')`); don't install them again. The old browsers and the scripts that drove them were in a temporary folder and are gone; [04](04-website.md#older-browsers) says where to get the browsers.
- **The repo is public.** Keep people's names, private addresses and anything the owners told you in confidence out of files and commit messages. Commit under a GitHub `noreply` address.

Prices, fees and legal points were researched on 18.12.2026, with sources in each doc. Many change on 1 January, so check again before anyone pays or signs.
