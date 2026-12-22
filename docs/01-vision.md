# 01 · Vision

## The read

A musician opened a guitar workshop in Bostanlı (**Gitarabak**) and put an espresso machine in it. Now the same room is also a café, and the cups say **Luthier · Coffee & Workshop**. Neither half is a side project: the workbench has a StewMac neck jig and a Floyd Rose on it, and the bar has a Nuova Simonelli Appia and a chalkboard menu.

The idea under it is in the Turkish word **ayar**. It covers a guitar setup (*gitar ayarı*: neck relief, action, intonation) and dialling in a grinder (*öğütme ayarı*). Both are small adjustments made by ear and by hand until something sounds or tastes right. The site's line comes from that: **"İkisi de ayar işi."** That shared craft is what holds the two lanes together, more than any brand device.

## Who it's for

| Who | What they need from the site | Where it lives |
|---|---|---|
| **Neighbours** (Bostanlı, Karşıyaka) | Is it open now, where exactly, what's on the menu | live status (header, home hero), `/kahve`, map, hours |
| **Players across İzmir** | What gets fixed, how intake works, how to reach the luthier, proof it's good | `/atolye`, intake form, WhatsApp, photos |
| **Brands** (guitar, strings, pickups, coffee, equipment) | Who these people are, what a collaboration could look like, a real address to write to | `/isbirligi`, `isbirligi@` |
| **Later: buyers** | Beans, straps, merch | `/dukkan` → hosted shop |

## What the site must do

1. **Answer "open now?" and "where?" in under five seconds** on a phone. Live status in the header on wide screens, and in the home and café heroes and the menu sheet on phones; a map that shows the ferry pier, and links to Google, Apple and Yandex Maps.
2. **Take a repair intake** (*ön kayıt*): instrument, model, what's wrong. It lands in `atolye@` with *Reply* pointed at the customer when they leave an e-mail address.
3. **Show the café honestly.** Real photos, the menu from the chalkboard, prices only when the owners confirm them.
4. **Give brands a reason and a route.** Five concrete offers in formal Turkish (*siz*) and a proper address.
5. **Be ready to sell** without rebuilding. Product cards already exist in the content model; when sales start, each card's button points at the shop.

## Principles

- **One house, two benches.** One site, one domain, one voice, with each lane's own colour room (charcoal workshop, pale-pistachio café). See [02-brand-system.md](02-brand-system.md).
- **Only real photos of the real room.** No stock images, no AI-made images.
- **Nothing tracks anyone.** No analytics, no cookies, no embedded Instagram or Google Maps. The map is drawn from OpenStreetMap data and served from the site.
- **Turkish that sounds like a person.** *Sen* for customers, *siz* for brands and legal text, TDK spelling (10.00, *İş birliği*, *Hikâye*).
- **Nothing unconfirmed gets published as fact.** Anything taken from a public listing or guessed from photos is in the `teyit` list (`npm run teyit`) until the owners confirm it.
- **The owners can change everything.** Hours, menu, services and products live in plain files under `src/content` and `src/data/site.ts`; page texts are in `src/pages/*.astro`.

## Phases

**0 · Launch** (this repo)
Site built and tested; domain registered; Workspace mail; the form mailing the right inbox. Runbook: [03-domain-dns-email.md](03-domain-dns-email.md).

**1 · First month after launch**
- Fix both Google listings and keep them as two profiles (D14): "Gitarabak" is filed as *Depo* (warehouse), and "Luthier" is unclaimed. See [08-local-presence.md](08-local-presence.md).
- Confirm everything in `npm run teyit`.
- Point both Instagram bios at the site.
- Print short links on cups and bags: `luthier.coffee/menu`, `luthier.coffee/randevu`.

**2 · Selling** (when the owners decide)
Beans and straps first, through a hosted Turkish shop linked from `/dukkan`, with the legal pieces in place first. See [05-commerce-roadmap.md](05-commerce-roadmap.md) and [06-legal-checklist.md](06-legal-checklist.md).

**3 · Ideas, not plans**
- **A setup card with every repaired guitar**, printed in the same mono spec-line style as the site: string gauge, neck relief, action at the 12th fret, the date. A coffee recipe card in the same format (dose, yield, time) goes in every bean bag. It's one object across both lanes, and people keep it.
- **Evenings in the room.** Small listening or playing nights when the workshop is closed, announced on Instagram and listed on the site.
- **A collaboration roast** with an İzmir roaster, labelled like a string pack.

## How we'll know it works (without tracking)

- Intake forms per month, counted in `atolye@`.
- Google review count and rating on both listings.
- Replies to brand outreach.
- Asking at the counter: "nereden duydunuz?" ("how did you hear about us?").

If the owners later want visitor numbers, Cloudflare Web Analytics is cookieless and can be switched on in minutes. That's their call. See D4.
