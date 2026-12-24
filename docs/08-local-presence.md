# 08 · Local presence: Google, Apple, Yandex, Instagram

Most people will meet this place on a map before they ever see the website, so the listings matter as much as the site. Platform rules were checked on **18.12.2026**.

## What's out there now (seen 18.12.2026)

| Listing | Name | Category | State |
|---|---|---|---|
| Google, listing 1 | **Gitarabak** | **"Depo"** (storage / warehouse). **Wrong** | Prof. Dr. Yusuf Vardar Sk. No:16/A; 5.0 from 8 reviews; phone +90 532 620 10 80; workshop hours; website `gitarabak.com` (down) |
| Google, listing 2 | **Luthier** | Kahve dükkanı | Şht. Kadir Turunç Sk. No:37; **unclaimed** ("Bu işletmeyi sahiplenin"); no phone, hours or website; 2 reviews |
| Apple Maps, Yandex | not checked | | Assume nothing is claimed |

The owners confirmed it's one room on a corner with two names.

## The setup (default)

**Keep two Google profiles, one per brand, and fix both.** Google's rule for co-located brands:

> "If your business location combines two or more brands, do not combine the brand names into a single Business Profile … If the brands operate independently, you may use a separate profile for each brand at this location." ([Google](https://support.google.com/business/answer/3038177?hl=en))

The two lanes have separate names, separate Instagram accounts, and the workshop has its own reviews. A Google profile can link only one Instagram account, so two profiles map neatly onto the two accounts.

**The condition** is that the café has its **own name on permanent signage**. That's also what Yandex's video check looks for. If the facade shows only one name, use the runner-up below.

| | Workshop profile | Café profile |
|---|---|---|
| Name | **Gitarabak** | **Luthier** |
| Primary category | *Musical instrument repair shop*. Type "müzik", "enstrüman" or "gitar" in the category field and pick the Turkish label it offers | **Kahve dükkanı** (or *Kafe*) |
| More categories | only if true on site: *Stringed instrument maker*, *Leather goods store* | *Coffee store* once beans are sold; *Coffee roasters* only if roasting happens there |
| Website | `https://luthier.coffee/atolye` | `https://luthier.coffee` (menu link: `/kahve#menu`) |
| Booking / services link | `https://luthier.coffee/atolye#on-kayit` | — |
| Instagram | `instagram.com/gitarabak` | `instagram.com/luthier.coffee` |
| Services / menu | custom services with no prices or URLs in the names: *Bakım ve ayar*, *Perde işleri*, *Eşik*, *Elektronik*, *Deri kayış* | the menu editor, or just the menu link |
| Hours | workshop hours | café hours (confirm them first) |
| Phone | 0532 620 10 80 | same, or the café's own line |

**Address:** use the same address on both, whichever one the owners choose for invoices and the künye (`teyit: address.street`). Two different street addresses for one door confuses Google and Yandex.

**Runner-up:** one profile under one name (**Luthier**), primary category *Kahve dükkanı*, with the workshop as an additional category. It's simpler, but Google says an independently run business shouldn't be reduced to a category, and the workshop's reviews would have to be merged in.

### Steps

1. **Fix "Gitarabak" first.** Whoever controls that profile goes to Edit profile → Business category and replaces *Depo* with the repair category. **Google may ask to verify again**, so have signage and proof of address ready ([Google](https://support.google.com/business/answer/7249669?hl=en)). If nobody knows who controls the profile, use "Bu işletmenin sahibi misiniz?" on the listing and request access.
2. **Claim "Luthier"** from the listing ("Bu işletmeyi sahiplenin"). Verification is usually a video of the facade, signage and interior.
3. Fill both as in the table. Add the same 4–6 real photos the site uses. Edits show within 10 minutes to 30 days.
4. **Never put both names in one profile name**, and no taglines, *"Coffee & Workshop"* or neighbourhood names in the name field. Google's name rules forbid taglines and location descriptors, and breaking them risks suspension.

## Apple Maps (Apple Business)

Apple Business replaced Business Connect on 14.04.2026. It's free, and *Brand and Location Management* is available in Türkiye (Apple's page of 16.12.2026) ([Apple](https://support.apple.com/126603)).

1. [business.apple.com](https://business.apple.com) → claim the location on Maps.
2. Verify by phone or with company documents (up to 5 business days).
3. Fill in categories, hours, a cover photo, logo (`public/icon-512.png`) and action links. Instagram can be the primary link until the site is live.

One or two places is the same decision as on Google.

## Yandex Haritalar (Yandex Business)

Free. Many people in Türkiye use Yandex Navi.

1. Log in with a Yandex ID at Yandex Business. Add the place: name, main category, address, phone, site.
2. Ownership is confirmed by an SMS or call code to the profile's phone. Use a direct number with no phone menu ([Yandex](https://yandex.com.tr/support/business-priority/tr/manage/verify)).
3. **Max 3 categories** per profile. Yandex's own Turkish labels:
   - café: *Kahve dükkanları*, *Kafe*
   - workshop: *Müzik enstrumanların tamiri* (Yandex's spelling), *Enstrüman mağazaları*
4. One address per profile, and no legal form (*Ltd. Şti.*) in the name.
5. Be ready for an **address check by video**: one continuous shot of the facade with the address plate, the signboard and the interior.

## Instagram

- Both bios link to the site: `luthier.coffee` on the café account, `luthier.coffee/atolye` on the workshop account.
- Highlights: `MENÜ`, `ATÖLYE`, `SAAT`, `YOL`, with covers in the brand colours ([02](02-brand-system.md) §7).
- **The site links to Instagram and never embeds it.** Meta's `embed.js` sends visitors' data to Meta even when they aren't logged in, and KVKK's cookie guide says social plugins shouldn't set third-party cookies by default ([Instagram cookie policy](https://privacycenter.instagram.com/policies/cookies/); [KVKK](https://kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber)). Post the same photos on the site instead.

**Keep the accounts.** Instagram is the main channel today, so losing an account costs more than anything on the site. Once a year, and whenever someone who helped leaves:
- **Two-factor authentication** in Accounts Center with an authenticator app, not SMS. Print the recovery codes and keep them with the Cloudflare backup codes.
- **Recovery e-mail and phone** that don't depend on the new domain. If `luthier.coffee` mail breaks or the domain lapses, an address on it can't receive the reset link. Step 9 of [03](03-domain-dns-email.md) lists the accounts still tied to `@gitarabak.com`.
- **Two people with access.** Put both accounts in a Meta Business portfolio the owners own, with both of them as admins, so one lost phone doesn't lock the shop out.
- **Where you're logged in** and **apps and websites**: remove old devices and any scheduling or design tool nobody uses any more.
- DMs saying the account will be closed for a copyright or "verification" problem are the usual phishing route. Meta doesn't send those as DMs.

## Keep them in sync

| What | Where |
|---|---|
| Hours, phone, address | `src/data/site.ts` → site, JSON-LD, footer. Then copy by hand to Google ×2, Apple, Yandex |
| Menu | `menu.yaml` → `/kahve` (Google may read it from the page) |
| Photos | `src/assets/photos/` and the listings |

The structured data on the site mirrors the two-profile setup: a `CafeOrCoffeeShop` (Luthier) with a `LocalBusiness` department (Gitarabak). Google's guidance lets an explicitly branded department keep its own name (its example: Best Buy and Geek Squad), so it stays "Gitarabak", not "Luthier Gitarabak" ([Google](https://developers.google.com/search/docs/appearance/structured-data/local-business)). The café carries both `menu` (the name Google documents) and `hasMenu` (schema.org's newer name). Each has its own name, page and Instagram, and there's no self-made star rating. Google ignores ratings a business publishes about itself ([Google](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)).

**Check the listings once a month.** Anyone can suggest edits on Google and Yandex, and Google adds social links by itself.

## Link previews

The social cards (`public/og/*.jpg`, 1200×630, 127–132 KB) stay under WhatsApp's limit. If a card changes, **give it a new file name**: Meta and WhatsApp cache previews by URL. Test with Meta's Sharing Debugger and one real WhatsApp message after launch.
