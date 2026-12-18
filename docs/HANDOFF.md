# Handoff

**As of 18.12.2026.** Read this first when picking the project up again.

## State

| Area | State |
|---|---|
| Website | Built, type-checked (`astro check` clean), 11 pages, Turkish. Runs locally; **not deployed** yet |
| Form Worker | Built, tested locally with `wrangler dev` (every path). The mail binding is commented out until the sending subdomain exists |
| Domain | **`luthier.coffee` is still unregistered.** `gitarabak.com` exists but sits in an unknown GoDaddy + Cloudflare account (runs to 23.11.2028) |
| Mail | Nothing set up. `gitarabak.com` has a half-working Yandex MX and no SPF/DKIM/DMARC |
| Docs | 01–08, DECISIONS, this file |
| Repo | Local git, `main`. GitHub repo to be created by the owner of the work, then pushed |

## Next steps, in order

1. **The owners confirm the facts** in `npm run teyit`: café hours, WhatsApp, services, the story, legal identity, photo consent.
2. **The owner creates the Cloudflare account and registers `luthier.coffee`** ([03](03-domain-dns-email.md) steps 1–2). Check the price shown: $37.20/yr, or premium.
3. **Deploy**: connect the repo in Workers Builds and add the custom domain (step 3).
4. **Workspace + DNS** (steps 4–5), then **form mail** (step 6), then **MTA-STS** (step 7).
5. In parallel: **find who holds `gitarabak.com`** (step 8).
6. **Google listings**: claim "Luthier", fix "Gitarabak" from *Depo* ([08](08-local-presence.md)).
7. Before any brand outreach: **İYS registration** ([07](07-collaborations.md)).

## Decisions the owners still owe

- Primary name and domain (D1): `luthier.coffee`, or wait for `gitarabak.com`.
- Mail host (D5): Google Workspace or Proton, and how many seats.
- Which address goes on invoices and the künye: Kadir Turunç Sk. No:37, or Prof. Dr. Yusuf Vardar Sk. No:16/A.
- Legal form (*esnaf* or *tacir*), which drives what the künye shows.
- Whether to publish café prices.

## What couldn't be verified here

- **Instagram content** of @luthier.coffee and @gitarabak. Instagram rate-limited every automated request, and no logged-in browser was available. Copy and photos come from the four photos supplied and the Google listings.
- **Café hours** (no listing has them; the workshop's hours are used for now).
- **Menu prices** (the chalkboard is unreadable in the photos).
- **Whether `luthier.coffee` is a premium name** (only Cloudflare's checkout shows the price).
- **KVKK standard contracts** with Cloudflare and Google: whether they'll sign, or whether a lawyer accepts another route.

## How to resume

```
npm ci && npm run dev      # site at :4321, unconfirmed spots outlined
npm run teyit              # open items
npm run check && npm run build
```

Research behind the docs was done on 18.12.2026 from primary sources. Each doc cites them. Prices and campaign terms in 03 and 05 expire, so re-check before paying.
