# 02 · Brand system

Everything in this system comes from the room itself. The colours are sampled from its materials, the motifs from the tools on the bench, and the type was picked to sit next to the existing cup sticker without fighting it. The owners' own marks (the oval **LUTHIER · COFFEE & WORKSHOP** sticker and the script *Luthier* on the yellow box) stay theirs. The site's wordmark is a typeset companion to them and doesn't replace them.

## 1. Names

| Level | Name | Use |
|---|---|---|
| House | **Luthier** · *Coffee & Workshop* | the place, the domain, the cups, the site header |
| Workshop lane | **Gitarabak** | the repair and setup work; keeps its Instagram, reviews and name recognition |
| Café lane | **Luthier Coffee** | the bar, the menu, later the beans |

Turkish casing turns the dotted `i` into `İ` when text is uppercased under `lang="tr"`, so "Luthier" becomes "LUTHİER". The site wraps foreign brand words in `lang="fr"` / `lang="en"` spans (see `Wordmark.astro`), and the map draws the label as literal caps. In any print file, typeset **LUTHIER** by hand, never with a Turkish-locale caps transform.

In running Turkish text the person is the ***usta***, not "luthier". *Luthier* is the brand name and stays one. The word comes from French *luth* (lute). The story page says so once, and that's enough.

## 2. Colour

Every swatch is named after the thing it was sampled from.

| Token | Hex | From | Role |
|---|---|---|---|
| `--mermer` | `#F4F0E8` | marble tabletops | page paper |
| `--mermer-2` | `#EAE3D6` | | cards |
| `--mermer-3` | `#DED5C4` | | hairlines on paper |
| `--pano` | `#2F3337` | charcoal pegboard | workshop surfaces |
| `--pano-2` / `-3` | `#3B4045` / `#4A5056` | | raised charcoal, hairlines on charcoal |
| `--murekkep` | `#1D1E1B` | | text |
| `--murekkep-2` | `#55544C` | | secondary text on paper |
| `--tas` | `#B9B2A3` | | secondary text on charcoal |
| `--adacayi` | `#8FA79D` | sage fluted bar front | café room, favicon |
| `--adacayi-koyu` | `#3F5B52` | | sage text and buttons on paper |
| `--adacayi-acik` | `#DCE5DF` | | café lane wash |
| `--mese` / `-koyu` | `#C38A47` / `#7E5226` | oak butcher block | warm accents, text-safe oak |
| `--hardal` | `#D8A83C` | mustard stool, the yellow box | primary button on charcoal |
| `--kiremit` / `-koyu` | `#B9522B` / `#9C4220` | terracotta terrazzo chip | the map pin, the closed-status dot; text accents (prices, FAQ markers, current page in the mobile menu, the e-mail signature link) |
| `--lacivert` | `#25395B` | navy terrazzo chip | focus ring, the pier marker |
| `--nane` | `#C3E2D5` | mint chairs | terrazzo chips, small highlights |

**Contrast** (WCAG 2.2, computed 18.12.2026). AA needs 4.5 for body text and 3 for large text.

| Pair | Ratio | OK for |
|---|---|---|
| `murekkep` on `mermer` | 14.74 | everything |
| `murekkep-2` on `mermer` / `mermer-2` | 6.70 / 5.97 | body text |
| `adacayi-koyu` on `mermer` | 6.53 | body text, buttons |
| `adacayi-koyu` on `adacayi-acik` | 5.77 | body text |
| `mese-koyu` on `mermer` | 5.92 | body text |
| `kiremit-koyu` on `mermer` | 5.75 | text accents, body text |
| `kiremit` on `mermer` | 4.29 | **large text only**, graphics |
| `lacivert` on `mermer` | 10.18 | everything |
| `mermer` on `pano` | 11.20 | everything |
| `tas` on `pano` | 6.04 | secondary text |
| `hardal` on `pano` | 5.81 | text, buttons |
| `murekkep` on `hardal` | 7.65 | button labels |
| `murekkep` on `adacayi` | 6.53 | text on the sage swatch |
| `murekkep` on `nane` | 12.09 | everything |

**Lane rooms.** Pages and sections switch rooms with one class:

| Class | Room | Used for |
|---|---|---|
| `.lane-atolye` | charcoal paper, `hardal` actions | the workshop |
| `.lane-kahve` | pale sage, `adacayi-koyu` actions | the café |
| `.lane-kagit` | marble paper | neutral pages |

## 3. Type

| Role | Face | Why |
|---|---|---|
| Display | **Fraunces** (variable: `opsz`, `wght`, `SOFT`, `WONK`) | A soft old-style serif that sits beside the cup's teal serif caps. Set at `SOFT 60, WONK 0`: warm, never quirky. |
| Text | **Instrument Sans** (variable `wght`) | Plain, a little mechanical, very legible at small sizes in Turkish. |
| Spec lines | **IBM Plex Mono** 400 / 500 | The voice of measurements, prices, hours and labels: `TEL .010–.046 · 12. PERDE 1,6 mm`. |

- All three are SIL Open Font License and **self-hosted**: no request ever goes to Google Fonts.
- `scripts/build-fonts.py` subsets Fraunces and Instrument Sans into a Latin file plus a tiny Turkish file holding only Ğ ğ İ Ş ş ₺. IBM Plex Mono ships unmodified, because IBM reserves the name "Plex" and the OFL counts a subset as a modified version.
  - The whole set is 292 KB across 12 files.
  - Fraunces' Turkish file went from 103 KB to 11 KB.
  - Instrument Sans has no ₺ glyph, so prices are set in mono or serif.
- `font-variant-ligatures: no-common-ligatures` is on site-wide, because the `fi` ligature swallows the dot that tells *i* from *ı*.

**Scale.** The type scale is fluid. Its ratio moves from **1.25** (a major third) on a phone to **1.333** (a perfect fourth) on a wide screen. Those are the two intervals of standard guitar tuning: fourths everywhere except the major third between G and B. Tokens run `--step-n2` to `--step-7`, with matching `--space-*` steps.

## 4. Motifs

Each motif is a component. None is decoration for its own sake: each one is a real object from the room drawn to its real numbers.

| Motif | Component | Real reference |
|---|---|---|
| **Etiket**: the paper tag a luthier ties to a headstock | `Etiket.astro` | The card shape used for services, offers and products, with a punched hole and clipped corners. The same object becomes the bag label and the hang tag (§7). |
| **Six strings** | `Strings.astro` | A section divider whose line weights follow a real 10–46 set (.010 .013 .017 .026 .036 .046). The three wound strings carry a winding texture. |
| **Fret rule** | `FretRule.astro` | Fret positions for a 648 mm (25.5″) scale, *L × (1 − 2^(−n/12))*, like a slotting template. |
| **Terrazzo** | `Terrazzo.astro` | Seeded chips in terracotta, mustard, navy, sage, oak, mint, ink and a pale blue (#6C8FB5), as on the floor; `tone="quiet"` uses four muted greys for placeholders. The same seed always gives the same pattern. Used in the band across the top of the footer and on the `/dukkan` cards. The brief of 22.12.2026 singles this motif out as the one to refine the palette around ([HANDOFF](HANDOFF.md)). |
| **Fluting** | CSS on the café hero | The sage fluted bar front. |
| **Spec line** | `.mono` / `.eyebrow` | Workshop measurements and café recipes written the same way. |

## 5. Voice

**Register.**

| Who | Register | Example |
|---|---|---|
| Customers | ***sen***, warm, short | "Gitarını getir, birlikte bakalım." |
| Brands, the KVKK notice, anything contractual | ***siz*** | "Markanızla birlikte neler yapabileceğimizi konuşmak isteriz." |

The contact form switches labels by topic for this reason.

**Spelling and style (TDK).**

| Topic | Rule |
|---|---|
| Times | **10.00**, not 10:00. Suffixes follow pronunciation with a typographic apostrophe: *17.00’ye kadar*, *13.00’te*. `src/lib/tr.ts` does this, tested on 26 cases. |
| Words that are often misspelled | ***İş birliği*** (two words), ***hikâye***, ***tezgâh***, ***mekân***. |
| Addresses | *Sk.*, *Cd.*, *No:37*; *Bostanlı, 35590 Karşıyaka/İzmir*. |
| Phone | **0532 620 10 80** |
| Prices | **₺150** or **150 TL**. A suffix attaches to *TL*: *150 TL’den başlayan*. |
| Dates | **18.12.2026** in tables, *18 Aralık 2026* in prose. |
| Weekdays | Spelled out: **Pazartesi–Cuma**, **Cumartesi**. TDK lists no weekday abbreviations, so "Pzt" isn't a standard form. |
| Apostrophe | ’ (U+2019), never '. |

**Words.**

| Use | Avoid |
|---|---|
| ayar, bakım, onarım, perde, eşik, sap, klavye, tel, usta, tezgâh, atölye | *deneyim yaşatmak*, *tutku*, *eşsiz*, *kaliteli hizmet*, *uzman kadro*, *hizmetinizdeyiz* |
| Concrete claims: "Perde düzeltme, sap ayarı, eşik değişimi" | Promises: "En iyi gitar bakımı" |
| Full stops | Exclamation marks, emoji in site copy |

Where the English trade word is what players actually say, keep it: *Floyd Rose*, *setup* (once, glossed as *ayar*), *pickup* (*manyetik* is fine too).

## 6. Photography

Only real photographs of the room and the work. No stock images and no AI-made images.

**What the site needs next.** `PhotoSlot.astro` draws a placeholder that shows its brief in dev builds; no page uses it yet. To mark a gap, put `<PhotoSlot brief="…" />` where the photo should go. The shots still needed:

1. Storefront from across the street, daylight, door open.
2. Hands on a guitar mid-setup: feeler gauge or straightedge on the neck.
3. Fret levelling or crowning close-up.
4. An espresso pour at the Appia, from the side, at bar height.
5. The chalkboard menu, square on, legible.
6. The mint chairs and terrazzo floor with a cup on a marble table.
7. A strap being stitched.
8. Portraits of the usta and the barista, with their consent.

**Rules.**
- Window light, no flash, colours left as they are.
- Get written consent from anyone recognisable.
- No identifiable children: the two framed photos on the wall are blurred in the current images.
- Strip location data from every file. `sharp` does this in the build, and the source photos here were checked.

## 7. Applications

| Object | Spec |
|---|---|
| **Cup** | Keep the existing oval sticker. |
| **Bean bag label** | An *etiket*, 70 × 110 mm: house name, then spec lines `KÖKEN · İŞLEM · KAVRUM · NOTLAR · KAVURMA TARİHİ`, then `luthier.coffee`. |
| **Setup card** (goes back with every repaired guitar) | The same etiket on stiffer card: `TEL .010–.046 · SAP EĞİMİ 0,25 mm · 12. PERDE AKSİYON 1,6 / 1,8 mm · TARİH · USTA`. The coffee recipe card uses the same layout: `DOZ 18 g · ÇIKTI 36 g · SÜRE 28 sn`. |
| **Strap hang tag** | An etiket with leather type, length and care line. |
| **Email signature** | Plain text first: name, role, `Luthier · Coffee & Workshop`, address, phone, `luthier.coffee`. The HTML version is in `brand/email-signature.html`: the name and the LUTHIER line in Georgia (no web fonts), no images, no tracking pixels. |
| **Instagram** | Highlight covers in `pano` and `adacayi-acik` with mono labels (`MENÜ`, `ATÖLYE`, `SAAT`, `YOL`). The café bio links to `luthier.coffee`, the workshop bio to `luthier.coffee/atolye` ([08](08-local-presence.md#instagram)). |
| **Window vinyl** | The old decals read `@orecords_` and `@gitarabak`. Replace them with `LUTHIER · COFFEE & WORKSHOP`, the hours, and `luthier.coffee`. |
| **Short links** for print | `luthier.coffee/menu`, `/randevu`, `/instagram`, `/gitarabak` (see `public/_redirects`). |
