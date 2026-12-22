# Handoff

**As of 22.12.2026. Start here.** This page says where things stand; the numbered docs hold the detail.

## In one paragraph

This is the website, brand system and launch plan for **Luthier** (café) and **Gitarabak** (guitar workshop), two trades in one room in Bostanlı, İzmir. The site is built, designed, reviewed and pushed. **It is not live**: no domain, no hosting account and no mailboxes exist yet. On the build side nothing holds it back any more. What's left before going public is six answers from the owners (`npm run yayin`), a Cloudflare account, and an afternoon with the site on real phones.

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

**The design pass (22.12.2026), done the same day:**
> "I really liked that colorful stone-like small bits you put in that top bar. It's kind of like reflecting the floor tiles. It's a very nice touch, and the color and aesthetic and design working around that with the color palettes, they are very important, and let's make sure we refine them. Everything is looking nice so far."
>
> "Let's refine health and quality check with the menu, UI and UX elements, all done very tasteful, very aesthetic, unique, tactile and physical feeling, and good taste while a user engages with them, both on mobile devices as well as desktop, computer, web."
>
> "Let's bring everything fully ready to a state where it can be attached to a domain and published as soon as ready."

They confirmed later that day that "top bar" meant the band of chips **across the top of the footer**: "I love that touch, so build from it."

And after seeing the terracotta version: "there was some versions previously with pistachio color as well in the UI elements. That was also nice. Didn't mean the terracotta version to replace it altogether, but maybe make a well aesthetic, beautiful style and well balanced blend." How the two share the work: [02](02-brand-system.md#2-colour), D20.

**The lettering and the buttons (22.12.2026), done the same day:**
> "Some of the UI element fonts, such as the buttons, look terrible. They look like very usual generic AI website slop. Let's refine and dive deeper into the style, aesthetic, and the best blend of user enjoyment, visual cohesion."

What came of it: [02](02-brand-system.md#3-type), D21.

**Decided by them:** domain and systems on Cloudflare; the repo is public; the first push went straight to `main` with no pull request; the two Google Maps links are the same place.

**Not decided by them:** everything in [DECISIONS](DECISIONS.md). Those are defaults picked while building, and nobody has ruled on them yet.

## Where things stand

| Area | State |
|---|---|
| Website | 12 pages in Turkish, on `main`. Not deployed |
| Test site | <https://robcoterminal.github.io/luthier-coffee/>, for the owner to look at. `npm run onizleme -- --gonder` updates it ([04](04-website.md#the-test-site)) |
| Design | The floor is the shop's own, the lettering follows the cup sticker, and buttons are glazed tiles like the wall behind the bar ([02](02-brand-system.md#how-things-behave)). Choices behind it: D15, D16, D20, D21 |
| Forms | Open the visitor's WhatsApp with the message written, because no mailbox exists. One switch turns them into e-mail ([04](04-website.md#forms)). The Worker for that is built and tested |
| Café hours | Not shown until confirmed. The site says to call first |
| Domain | `luthier.coffee` was unregistered on 18.12.2026. `gitarabak.com` is registered to 23.11.2028 in a GoDaddy and Cloudflare account nobody has identified |
| Mail | Nothing set up. No `@luthier.coffee` address is printed on the site for now |
| Cloud environment | `luthier-coffee`, tied to this repo. Its network is limited to code hosts, package registries and `api.openstreetmap.org`, so scripts can't fetch most other sites. Its setup script runs `npm ci` |
| Repo history | Commit IDs changed on 22.12.2026. A clone from before that needs to be made again |
| Where files are | The map of the repo is in the [README](../README.md#layout). Facts live in `src/data/site.ts`, page text in `src/pages/` and `src/content/` |

## Next, in order

### 1. Six answers from the owners

`npm run yayin` prints them: is 0532 620 10 80 on WhatsApp, the legal name and tax details, the KVKK contract for data going abroad, consent from the people in the photos, and a yes to the story and to the list of services. Delete each line from `teyit` in `src/data/site.ts` as it's settled. The list is a default (D19).

### 2. The site on real phones

Browsers were tested on a server, not on phones. Open the [test site](04-website.md#the-test-site) on an iPhone and an Android phone, in the shop if possible, and hold it against the real floor. Look at: the feel of the tiles under a finger, the menu opening and closing, swiping the service tags on `/atolye`, a form opening WhatsApp, the strings under a finger.

### 3. Launch

The runbook is [03](03-domain-dns-email.md): account and domain (steps 1–2), hosting (3), mail and DNS (4–5), form mail (6), MTA-STS (7), recovering `gitarabak.com` (8). Then the Google listings ([08](08-local-presence.md)). İYS registration comes before any brand outreach ([07](07-collaborations.md)).

## Checked, and not checked

**Checked on 22.12.2026**, in headless Chromium:
- `npm run check` and `npm run build`: no errors, 12 pages. `wrangler deploy --dry-run` packs the site and the Worker.
- Every page at 320, 390, 820 and 1440 px, and with text at 200%: no sideways scroll, no console or page errors.
- Every page by keyboard at 390 and 1440 px: each stop shows a ring, none hides under the header, the menu takes focus and gives it back.
- Forms in both modes, with and without JavaScript, under the production security headers ([04](04-website.md#forms)).
- Reduced motion, high contrast mode, and a simulated older browser.
- Other browsers, run for real on Linux: Safari's engine (WebKitGTK 2.36 to 2.52, about Safari 15.4 to 26), Firefox 102 to 162, Chrome 90 to 158. Found and fixed there: a crash in Chrome 117 to 121, coffee names broken mid-word on a first visit in Safari 18 and later, keys that shrank and lost presses in Safari 16.4 to 17, and no phone menu in browsers without popover. After the fixes: every control at 390 px in Safari's engine 2.36, 2.38, 2.40, 2.44 and 2.46 and in Chrome 90, 109, 120 and 158; menu and keys in 2.42, 2.48 and 2.52; the menu in Firefox 115 and 162; page to page in Chrome 117, 120 and 121.
- After the new lettering and tiles, run again on 22.12.2026: every control at 390 px in Safari's engine 2.36, 2.40, 2.46 and 2.48 and in Chrome 90, 109 and 158, the menu in Firefox 115 and 162, and a first visit with slow fonts on seven pages in the four Safari engines (nothing moves when the letters arrive). One tap on the row of stones on `/atolye` was missed once in 2.36 with four engines running at the same time; repeated 12 times it worked every time. The Linux build of 2.36 ignores the weight of every variable font, so button letters look thin there; Safari itself has applied it since version 11.
- Three fresh reviews of the new lettering and tiles (art direction, a customer on a phone, code and accessibility), all by AI. What they found is fixed, among it: no white in the message box in Chrome before 111 and Safari before 16.2, questions running under the plus tile at 200% text, and a phone menu wider than the screen there.
- Four reviews of the design pass (phones, tablet and desktop, accessibility, code and Turkish), with a second reviewer trying to refute each finding. What held up is fixed.

**Checked on 18.12.2026:** the 18.12 reviews, the Worker's bot traps and size limits, and no secrets, personal names or private e-mail addresses in the files.

**Not checked:**
- Any real phone, Safari itself (only its engine), and the browsers inside WhatsApp, Instagram and Samsung phones.
- Browsers older than those above. Chrome 80 and Firefox 78 open the site but it looks wrong in places.
- Anything on Cloudflare itself: deployment, headers, real mail delivery.
- Whether the number is on WhatsApp. The tests stop at the address the form opens.
- The new wording of `/kvkk` with a lawyer.
- The environment's setup script in a fresh session (it was only run by hand).
- Instagram content (every request was rate-limited), menu prices, and whether `luthier.coffee` is priced as a premium name.
- Whether Cloudflare and Google will sign the KVKK standard contract.

## Waiting on people

**The person running the project:**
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
npm run yayin                    # what is left before going public
npm run check && npm run build
```

- **`npm run dev` and `preview` don't apply `public/_headers`.** To test with the real security headers and the form, build, then run `npx wrangler dev` with a copy of `wrangler.jsonc` that has the `send_email` line uncommented. Set `email.hazir: true` in the copy too, or the forms go to WhatsApp. Mail is written to a local file, not sent.
- Claude's cloud container already has Playwright and Chromium (`require('playwright')`); don't install them again.
- **The repo is public.** Keep people's names, private addresses and anything the owners told you in confidence out of files and commit messages.

Prices, fees and legal points were researched on 18.12.2026, with sources in each doc. Many change on 1 January, so check again before anyone pays or signs.
