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

**The floor sets the palette.** The terrazzo is the one surface both counters stand on, so its stones come first and everything else was tuned to sit beside them (22.12.2026). They were measured on the shop's own photos, with the perspective taken out and the room's warm light evened out. Every swatch is named after the thing it came from.

**The stones**

| Token | Hex | On the floor | Role |
|---|---|---|---|
| `--arduvaz` | `#71818D` | slate, the most common | stones |
| `--somon` | `#DDA47A` | salmon | stones, tag rings |
| `--komur` | `#2E3840` | near-black | stones, dust |
| `--kiremit` / `-koyu` | `#A25E38` / `#86472A` | brick | map pin, "closed" stone, the stone in a chosen key; text accents, form errors. A tone between the two, `#8F4F2E`, is **the main key on paper** |
| `--zeytin` | `#B9B276` | olive | stones |
| `--kum` | `#C9BEAD` | stone grey | stones |
| `--gok` | `#A3BBC3` | duck-egg blue | stones |
| `--saman` | `#EEDFAE` | butter, rare | stones |
| `--lacivert` | `#223A66` | navy, the rarest and largest | focus ring, pier marker |

Mustard and mint are in the room (the stools, the chairs) but not in the floor, so they left the stones. Mint left the palette.

**The room**

| Token | Hex | From | Role |
|---|---|---|---|
| `--mermer` | `#F5F2EB` | marble tabletops | page paper |
| `--mermer-2` | `#EBE6DB` | the floor between the stones | cards, footer, form sections |
| `--mermer-3` | `#D9D2C4` | | hairlines on paper |
| `--derz` | `#D3CBBB` | the joints between the tiles | floor joints |
| `--pano` / `-2` / `-3` | `#2C3238` / `#394047` / `#4D555D` | charcoal pegboard, nudged towards the black stone | workshop surfaces, raised, hairlines |
| `--murekkep` / `-2` | `#1C1E1F` / `#53534D` | | text, secondary text on paper |
| `--tas` | `#BDB6A8` | | secondary text on charcoal |
| `--adacayi` / `-koyu` | `#8FA79D` / `#37544B` | sage fluted bar front | favicon, the fluting; the main key and text in the café |
| `--fistik` / `-acik` / `-orta` / `-koyu` | `#BFCC9F` / `#E1E7D4` / `#6A7E49` / `#415034` | pistachio: the bar, the wall tiles and the chairs as they look under the shop's warm lamps | **the second key on paper and on tags**, a chosen key (`--secili`, `#D4DEBB`); the café's wash; the "open" stone; "in stock" |
| `--mese` / `-koyu` | `#C38A47` / `#7A4F26` | oak butcher block | warm accents, text-safe oak |
| `--hardal` | `#D9A93B` | mustard stool, the yellow box | the main key in the workshop |

**Brick and pistachio.** They are near opposites on the colour wheel, so they carry the site together and never compete for the same job. Pistachio takes areas: second keys, washes, whatever is chosen. Brick takes the one main key and the points: stones, rings, the pin, small accents. One of each in view is right; a page of either is not. Navy is left for the focus ring, the pier and its stone.

**Contrast** (WCAG 2.2, computed 22.12.2026). Text needs 4.5, large text and control edges 3.

| Text | on `mermer` | on `mermer-2` | on `fistik-acik` |
|---|---|---|---|
| `murekkep` | 14.97 | 13.45 | 13.21 |
| `murekkep-2` | 6.93 | 6.22 | 6.11 |
| `adacayi-koyu` | 7.42 | 6.66 | 6.55 |
| `fistik-koyu` | 7.76 | 6.97 | 6.85 |
| `lacivert` | 10.07 | 9.05 | 8.89 |
| `kiremit-koyu` | 6.37 | 5.72 | 5.62 |
| `mese-koyu` | 6.32 | 5.67 | |
| `kiremit` | 4.48, **large text and graphics only** | 4.02 | |

| Pair | Ratio |
|---|---|
| `mermer` on `pano` | 11.59 |
| `tas` on `pano` / `pano-2` | 6.43 / 5.21 |
| `hardal` on `pano` | 5.98 |
| `murekkep` on `hardal` (workshop keys) | 7.72 |
| `mermer` on the brick key, its face / its lit top edge | 5.65 / 4.62 |
| `mermer` on `adacayi-koyu` (café keys) | 7.42 |
| `murekkep` on `fistik` / `--secili` (second keys, chosen keys) | 9.84 / 11.93 |
| `--kenar`, the edge of a field: on `mermer` / `mermer-2` / `pano` / `fistik-acik` | 3.62 / 3.25 / 4.12 / 3.35 |

**Lane rooms.** Pages and sections switch rooms with one class:

| Class | Room | Used for |
|---|---|---|
| `.lane-atolye` | charcoal, `hardal` keys | the workshop |
| `.lane-kahve` | pale pistachio, `adacayi-koyu` keys | the café |
| `.lane-kagit` | the floor's ground colour, brick keys | forms and neutral sections |

A room sets the colour of its main key (`--action`) and its second key (`--ikinci`), its raised surface (`--yuzey`), the side wall under it (`--duvar`) and the edge of its pockets (`--kenar`), so one component works in all of them.

## 3. Type

| Role | Face | Why |
|---|---|---|
| Display | **Fraunces** (variable: `opsz`, `wght`, `SOFT`) | A soft old-style serif that sits beside the cup's teal serif caps. Set at `SOFT 60, WONK 0`: warm, never quirky. |
| Text | **Instrument Sans** (variable `wght`) | Plain, a little mechanical, very legible at small sizes in Turkish. |
| Spec lines | **IBM Plex Mono** 400 / 500 | The voice of measurements, prices, hours and labels: `TEL .010–.046 · 12. PERDE 1,6 mm`. |

- All three are SIL Open Font License and **self-hosted**: no request ever goes to Google Fonts.
- `scripts/build-fonts.py` subsets Fraunces and Instrument Sans into a Latin file plus a tiny Turkish file holding only Ğ ğ İ Ş ş ₺. IBM Plex Mono ships unmodified, because IBM reserves the name "Plex" and the OFL counts a subset as a modified version.
  - The whole set is 230 KB across 12 files.
  - Fraunces' Turkish file went from 103 KB to 9 KB.
  - Fraunces is cut to weights 400–600, with `WONK` fixed at 0. Its own default is the leaning n, m and h, and a rule that forgot to switch it off used to bring them back.
  - The one italic is the sea's name on the map, the way maps write water (`Fraunces Harita`, 3 KB).
  - Instrument Sans has no ₺ glyph, so prices are set in mono or serif.
- `font-variant-ligatures: no-common-ligatures` is on site-wide, because the `fi` ligature swallows the dot that tells *i* from *ı*.

**Scale.** The type scale is fluid. Its ratio moves from **1.25** (a major third) on a phone to **1.333** (a perfect fourth) on a wide screen. Those are the two intervals of standard guitar tuning: fourths everywhere except the major third between G and B. Tokens run `--step-n2` to `--step-7`, with matching `--space-*` steps.

## 4. Motifs

Each motif is a component. None is decoration for its own sake: each one is a real object from the room drawn to its real numbers.

| Motif | Component | Real reference |
|---|---|---|
| **The floor** | `Zemin.astro`, `scripts/build-zemin.mjs` | 93 stones traced from the shop's terrazzo, with their real outline, size and colour, laid into three tiles (taken as 60 cm) in the proportions counted on the photos. The tiles are laid turned, the way a tiler would. Only the stones are the floor's; the layout is ours, because the printed pattern belongs to the tile maker. It runs across the top of the footer, under the phone menu, under the offers on `/isbirligi` and under the products on `/dukkan`, drawn true to size: a strap end, spilled beans, a folded shirt. On `/404` one stone is missing. |
| **Etiket**: the paper tag a luthier ties to a headstock | `Etiket.astro` | The card shape for services, offers and products: clipped corners, a real hole, a ring in a stone's colour, a string. It hangs from the hole and swings; `yerde` lays it on the floor instead. The same object becomes the bag label and the hang tag (§7). |
| **Six strings** | `Strings.astro` | A section divider whose line weights follow a real 10–46 set (.010 .013 .017 .026 .036 .046). The three wound strings carry a winding texture. Draw a finger or the mouse across and they ring; a thick string swings slower and longer than a thin one. |
| **Fret rule** | `FretRule.astro` | Fret positions for a 648 mm (25.5″) scale, *L × (1 − 2^(−n/12))*, like a slotting template. |
| **Fluting** | CSS on the café hero | The sage fluted bar front. |
| **Spec line** | `.mono` / `.eyebrow` | Workshop measurements and café recipes written the same way. |

### How things behave

Everything you can touch acts like a thing in the room, lit from above. The rules live at the top of the "How things behave" part of `src/styles/global.css`; new parts should reuse them.

| Class | It is | It does |
|---|---|---|
| `.btn` | a **key** with a side wall | goes down the moment it's pressed (60 ms), stays down while it works, springs back (420 ms). `.btn--ikinci` is cut from the room's own surface, `.btn--kucuk` is small |
| `.yuva` | a **pocket** cut into the surface | holds things: text fields, the tick box |
| `.tas` | a **stone** from the floor | set in a pocket it means "this one": the current page, a ticked box, a chosen answer, open or closed. It is never the only sign: the current page is also bold, open and closed are written out |
| `.etiket` | a **paper tag** on a string | swings when it's touched and when the rail stops, not when the page scrolls under a still pointer; its foot moves 5 px at most, and it holds still when you reach for the key on it |

- A press answers a finger at once. Hover effects only exist where there is a mouse.
- Under `prefers-reduced-motion` nothing travels, swings or slides. In forced-colours mode the edges become real borders.
- Going to another page, the stone under the current item slides to its new place and a shared photo grows into the next one (`@view-transition`, no script).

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
| **Instagram** | Highlight covers in `pano` and `fistik-acik` with mono labels (`MENÜ`, `ATÖLYE`, `SAAT`, `YOL`). The café bio links to `luthier.coffee`, the workshop bio to `luthier.coffee/atolye` ([08](08-local-presence.md#instagram)). |
| **Window vinyl** | The old decals read `@orecords_` and `@gitarabak`. Replace them with `LUTHIER · COFFEE & WORKSHOP`, the hours, and `luthier.coffee`. |
| **Short links** for print | `luthier.coffee/menu`, `/randevu`, `/instagram`, `/gitarabak` (see `public/_redirects`). |
