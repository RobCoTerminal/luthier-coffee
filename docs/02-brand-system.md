# 02 · Brand system

Everything in this system comes from the room itself. The colours are sampled from its materials, the motifs from the tools on the bench, and the type follows the lettering already on the cup sticker. The owners' own marks (the oval **LUTHIER · COFFEE & WORKSHOP** sticker and the script *Luthier* on the yellow box) stay theirs. The site's wordmark is a typeset companion to them and doesn't replace them.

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
| `--komur` | `#2E3840` | near-black | stones, nails |
| `--kiremit` | `#A25E38` | brick | the workshop's stone, the "closed" stone |
| `--zeytin` | `#B9B276` | olive | the café's stone |
| `--kum` | `#C9BEAD` | stone grey | stones |
| `--gok` | `#A3BBC3` | duck-egg blue | stones |
| `--saman` | `#EEDFAE` | butter, rare | stones |
| `--lacivert` | `#223A66` | navy, the rarest and largest | stones, the pier on the map |

**The two glazes**

| Token | Hex | Under the pointer / pressed | Role |
|---|---|---|---|
| `--terakota` | `#A4472A` | `#98401F` / `#7F341D` | **what you do**: the one main tile, the same in every room. As text, `--terakota-2` `#8F3B21` |
| `--fistik` | `#C2D09D` | `#B5C58D` / `#A6B87E` | **what goes with it, and what is chosen**: the second tile, the menu tile, a picked instrument. As text, `--fistik-koyu` `#3F5033` |
| `--beyaz` | `#FCFBF5` | | white glaze: fields, choices not yet made, questions, paper tags. In the café it is the second tile, because the wall there is already pistachio |

**The room**

| Token | Hex | From | Role |
|---|---|---|---|
| `--mermer` | `#F2F3EC` | marble tabletops, with a little of the tiles' green | page |
| `--mermer-2` | `#DDE4CB` | pistachio, thinned | footer |
| `--mermer-3` | `#BCC4B4` | | hairlines on paper |
| `--fistik-acik` | `#D2DDB9` | the tiled wall behind the bar | the café's rooms |
| `--kil` | `#E8D6C2` | terracotta, thinned | the sheet you fill in: every form |
| `--nane` | `#CBDECD` | the oval on the cup | the wordmark's oval, and nothing else. A shade deeper in the footer, `#B9D3C3` |
| `--murekkep` / `-2` | `#1A3731` / `#475B53` | the deep teal of the cup lettering | text, secondary text, focus ring |
| `--harc` | `#A9B395` | grout | the joints round everything you can press: `#B4BDA2` on a tag, `#12161A` in the workshop, `#ECEFDD` in the café, `#CBB79F` on clay |
| `--pano` / `-2` / `-3` | `#2C3238` / `#394047` / `#56605F` | charcoal pegboard | workshop surfaces, raised, hairlines |
| `--tas` | `#BAC2B4` | | secondary text on charcoal |
| `--zemin` / `--derz` | `#EBE6DB` / `#D3CBBB` | the floor between the stones, its joints | the floor |

**Terracotta and pistachio.** They are near opposites on the colour wheel, so they carry the site together and never compete for the same job. Set side by side in one bed they are the site's signature: one terracotta tile, one pistachio. Every page has at least one such pair or a terracotta tile in view near something green. Never two terracotta tiles in one bed. Mustard is in the room (the stools, the yellow box) and left to the photographs.

**Contrast** (WCAG 2.2, computed 22.12.2026). Text needs 4.5, large text and control edges 3.

| Text | `mermer` | `mermer-2` | `fistik-acik` | `kil` | `beyaz` |
|---|---|---|---|---|---|
| `murekkep` | 11.50 | 9.81 | 9.04 | 9.07 | 12.39 |
| `murekkep-2` | 6.51 | 5.55 | 6.08 (`#3C5048` there) | 5.81 (`#4C5049` there) | 7.01 |
| `terakota-2` | 6.68 | 5.70 | 5.25 | 5.27 | 7.19 |
| `fistik-koyu` | 7.81 | 6.66 | 6.14 | 6.16 | 8.42 |

| Pair | Ratio |
|---|---|
| white on the terracotta tile: at rest / under the pointer / pressed | 5.77 / 6.56 / 8.40 |
| ink on the pistachio tile: at rest / under the pointer / pressed | 7.83 / 6.93 / 5.98 |
| ink on the oval: header / footer | 9.10 / 8.06 |
| `#F0F2E4` / `tas` / `fistik` on `pano` | 11.43 / 7.07 / 7.90 |
| the edge of a field on clay | 3.07 |
| the terracotta stone in a chosen tile | 3.64 |

**Lane rooms.** Pages and sections switch rooms with one class:

| Class | Room | Used for |
|---|---|---|
| `.lane-atolye` | charcoal, dark joints | the workshop |
| `.lane-kahve` | pistachio wall, pale joints, white second tile | the café |
| `.lane-kagit` | clay | forms |

A room sets its joints (`--harc`), its second tile (`--ikinci`), its raised surface (`--yuzey`) and the edge of its fields (`--kenar`), so one component works in all of them.

## 3. Type

The cup sticker is set in a strong serif with bracketed feet, in capitals. The type on the site is chosen to belong with it. (The script on the yellow box is a drawing, and stays one.) There is no sans-serif and no typewriter face on the site.

| Role | Face | Where |
|---|---|---|
| Headlines | **Libre Caslon Condensed**, 500 | h1 to h3. Narrow, so long Turkish words stay large on a phone |
| Everything you press or look up | **Besley**, 500 to 700 | tiles, labels, hours, prices, menu items, the header. A Clarendon, after the one Robert Besley's foundry registered in 1845; Clarendons were cut to stand out in a line of text and became the letter of signs and labels |
| Reading | **Libre Caslon Text** | paragraphs. Bold capitals for the wordmark |
| Asides | its **italic** (`.sessiz`) | notes, "yakında", what you type into a form |

**Rules**
- Upper and lower case everywhere. The only capitals are the wordmark's.
- No letterspacing beyond a hair. No small capitals, no arrows after labels.
- A small line above a headline (`.eyebrow`) only where it says something the headline doesn't: *Gitarabak* over *Gitara bakıyoruz.* earns its place, *Kahve* over *Kahve, gitarların yanında.* doesn't.
- Labels say what happens: *Bu iş için yaz*, *Menüye bak*, *WhatsApp’ta aç*.

**Files**
- All of it is SIL Open Font License and **self-hosted**: no request ever goes to Google Fonts. 129 KB in 11 files.
- `scripts/build-fonts.py` cuts each face to a Latin file plus a tiny Turkish one (Ğ ğ İ Ş ş). None of them has a ₺, so that one sign is borrowed from Vollkorn (`lira.woff2`).
- `src/styles/fonts-yedek.css` holds stand-ins measured against Georgia, Times and Noto Serif, so lines don't jump when the real fonts arrive.
- `font-variant-ligatures: no-common-ligatures` is on site-wide, because the `fi` ligature swallows the dot that tells *i* from *ı*.

**Scale.** The type scale is fluid. Its ratio moves from **1.25** (a major third) on a phone to **1.333** (a perfect fourth) on a wide screen. Those are the two intervals of standard guitar tuning: fourths everywhere except the major third between G and B. Tokens run `--step-n2` to `--step-7`, with matching `--space-*` steps. Besley has two sizes on tiles: `--step-0`, and 1rem for the small ones.

**The wordmark** is set the way the sticker is: LUTHIER over COFFEE & WORKSHOP, on the mint oval. The oval belongs to it alone.

## 4. Motifs

Each motif is a component. None is decoration for its own sake: each one is a real object from the room drawn to its real numbers.

| Motif | Component | Real reference |
|---|---|---|
| **The floor** | `Zemin.astro`, `scripts/build-zemin.mjs` | 93 stones traced from the shop's terrazzo, with their real outline, size and colour, laid into three tiles (taken as 60 cm) in the proportions counted on the photos. The tiles are laid turned, the way a tiler would. Only the stones are the floor's; the layout is ours, because the printed pattern belongs to the tile maker. It runs across the top of the footer, under the phone menu, under the offers on `/isbirligi` and under the products on `/dukkan`, drawn true to size: a strap end, spilled beans, a folded shirt. On `/404` one stone is missing. |
| **Etiket**: the paper tag a luthier ties to a headstock | `Etiket.astro` | The card shape for services, offers, products and the coffee menu: clipped corners, a real hole, a ring in a stone's colour, a string. It hangs from the hole and swings; `yerde` lays it on the floor instead. The same object becomes the bag label and the hang tag (§7). |
| **Six strings** | `Strings.astro` | A section divider whose line weights follow a real 10–46 set (.010 .013 .017 .026 .036 .046). The three wound strings carry a winding texture. Draw a finger or the mouse across and they ring; a thick string swings slower and longer than a thin one. |
| **Fret rule** | `FretRule.astro` | Fret positions for a 648 mm (25.5″) scale, *L × (1 − 2^(−n/12))*, like a slotting template. |
| **The wall** | `duvar.svg`, drawn by `scripts/build-zemin.mjs` | The glazed tiles behind the bar, twice as wide as high, joints straight up and down. It stands behind the opening of `/kahve` and is where the buttons come from. |

### How things behave

Everything you can press is a glazed tile set in a wall, lit from above. The rules live at the top of the "how things behave" part of `src/styles/global.css`; new parts should reuse them.

| Class | It is | It does |
|---|---|---|
| `.btn` | a **tile** in its joint | the glaze deepens under a pointer. Under a finger it goes two pixels into the wall at once (55 ms) with its top edge in shade, and comes back calmly (340 ms). It stays in while it works. The joint never moves. `.btn--ikinci` is pistachio, `.btn--kucuk` is small |
| `.btns`, `.yatak` | tiles in **one bed** | they share their joints. When they don't fit side by side, each fills its row |
| `.yuva` | a **bay** with its tile missing | you fill it in: text fields, the tick box. The message box is ruled for writing |
| `.tas` | a **stone** from the floor | let into something, it means "this one": the current page, a picked instrument, the job you came with, open or closed. It is never the only sign: the current page is also bold, open and closed are written out |
| `.etiket` | a **paper tag** on a string | swings when it's touched and when the rail stops, not when the page scrolls under a still pointer; its foot moves 5 px at most, and it holds still when you reach for the tile on it |

- A press answers a finger at once. Hover effects only exist where there is a mouse.
- A choice stays pressed in. That is the same picture as a press, on purpose.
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
| **Bean bag label** | An *etiket*, 70 × 110 mm: house name, then *köken, işlem, kavrum, notlar, kavurma tarihi* in Besley, the answers in Caslon italic, then `luthier.coffee`. |
| **Setup card** (goes back with every repaired guitar) | The same etiket on stiffer card: *tel .010–.046, sap eğimi 0,25 mm, 12. perdede aksiyon 1,6 / 1,8 mm, tarih, usta*. The coffee recipe card uses the same layout: *doz 18 g, çıktı 36 g, süre 28 sn*. |
| **Strap hang tag** | An etiket with leather type, length and care line. |
| **Email signature** | Plain text first: name, role, `Luthier · Coffee & Workshop`, address, phone, `luthier.coffee`. The HTML version is in `brand/email-signature.html`: the name and the LUTHIER line in Georgia (no web fonts), no images, no tracking pixels. |
| **Instagram** | Highlight covers in `pano` and `fistik-acik`, lettered in Besley (*Menü*, *Atölye*, *Saat*, *Yol*). The café bio links to `luthier.coffee`, the workshop bio to `luthier.coffee/atolye` ([08](08-local-presence.md#instagram)). |
| **Window vinyl** | The old decals read `@orecords_` and `@gitarabak`. Replace them with `LUTHIER · COFFEE & WORKSHOP`, the hours, and `luthier.coffee`. |
| **Short links** for print | `luthier.coffee/menu`, `/randevu`, `/instagram`, `/gitarabak` (see `public/_redirects`). |
