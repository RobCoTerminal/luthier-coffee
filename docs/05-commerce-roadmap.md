# 05 · Commerce roadmap

How to start selling beans, straps and merch without rebuilding the site and without putting trackers on it. Prices were researched on **18.12.2026**. Several campaigns end on 18.12 and 31.12, so re-check the figures before signing anything.

The legal side of each phase is in [06-legal-checklist.md](06-legal-checklist.md), section B.

## The constraints that shape this

- **No credit-card installments on food.** BDDK bans *taksit* on food purchases, so instalments can help sell straps and merch but never beans. Don't advertise *taksit* on coffee. ([BDDK](https://www.bddk.org.tr/Mevzuat/DokumanGetir/16))
- **No Stripe, no Shopify Payments in Türkiye.** Every shop route goes through a Turkish payment provider: iyzico, PayTR or a platform's own POS.
- **Avoid Param, Papara and Sipay** as a new merchant:
  - Param has been under a TMSF trustee since 13.07.2026, and merchant receivables are being paid out in tranches.
  - Papara and Sipay operate under court stays.
- **Every hosted checkout is someone else's page**, with its own scripts. The site can stay tracker-free; the payment page can't be guaranteed to.
- **Walk-in shipping rates are high.**
  - 1 desi, 201–600 km: Aras ₺199.00 + KDV; Yurtiçi ₺323.50 + KDV + 2.35%.
  - Platform-contracted rates start at about ₺86.90.
  - Negotiate a carrier contract before pricing free shipping.

## Phase 0 · Now: message to order (fixed cost ₺0)

Already built:
- Set a product's `durum: stokta` in `src/content/urunler/*.md` and its card shows **Mesajla sipariş**, a plain `wa.me` link with the product name pre-filled. Nothing is embedded and nothing tracks.
- Take payment per order in the chat:
  - a **PayTR payment link** (valid 30 days, single use), or
  - an **iyzico FastLink**, or
  - bank transfer (FAST).
- Ship at the counter, or with a negotiated rate.

Selling *only* through social media or WhatsApp needs no ETBİS registration (Ticaret Bakanlığı FAQ Q16). ⚖︎ Whether product cards with prices on your own site plus a "message to order" button still count as "only social media" is a grey area. Ask the accountant before putting prices on the cards.

## Phase 1 · A small catalogue, 5–20 items

**My pick: iyzico Link product links as each card's "Satın al" button.** Put the link in the product's `satinAl` field and the button switches by itself.

| | iyzico Link |
|---|---|
| Fee | **4.29% + ₺0.25** with a company, 4.49% + ₺0.25 as an individual. BSMV included. No monthly fee. |
| Payout | Following Wednesday (company) |
| Stock | Per-link stock count; it can ask for the buyer's address |
| Cards | Turkish cards including troy |
| Automation | Links can be created by API, so a small script could keep the Astro product files and the links in sync |
| Downside | No cart, no shipping integration, so you need your own carrier contract |

**Runner-up: Shopier product links.** No fixed fee, a cart, and contracted shipping on orders over ₺200. The headline fee is 2.99% + ₺0.49 + KDV, but third-party tables put small sellers at **5.99% + ₺0.49 + KDV**, and I couldn't read Shopier's own tier table. Shops live at `shopier.com/<name>`, with no custom domain found. One instalment rule per shop, set by category, so a food-category shop may lose *taksit* on straps too.

**Rough monthly cost at ₺20,000 sales, about 33 orders:**

| Route | Cost per month |
|---|---|
| iyzico Link | about ₺866 |
| Shopier | about ₺737–1,457 |
| Shopify Basic + iyzico | about ₺1,266 + $19 |
| ikas Lift | about ₺4,660 |

## Phase 2 · A full shop

Choose this when orders are steady enough that carts, stock and labels save real time.

**(a) Most built in: ikas Lift on `magaza.luthier.coffee`.**
- **₺55,927 / yr** (campaign price; the page doesn't say whether KDV is included).
- Its own POS is **0% on single payments up to ₺75,000, settled in 7 days**. That suits coffee, since food can't take instalments anyway.
- Contracted Aras, Yurtiçi, DHL eCommerce, HepsiJET and Kolay Gelsin from ₺86.90.
- Against iyzico's 4.29% it pays for itself at about **₺1.3M a year** in sales.

Before buying, confirm with ikas that:
1. a subdomain-only setup works (only root + www is documented), and
2. a self-built theme (ikas.dev, beta) runs on Lift, so the design tokens can carry over.

If it's on Cloudflare DNS, start its CNAME as **DNS-only** (grey cloud).

**(b) Most design control: keep Astro and add Shopify Basic headless.**
- $19/mo billed annually, in USD.
- Storefront API, with iyzico as the payment app.
- Shopify adds a 2% fee on top of iyzico for a third-party gateway, and USD billing brings currency risk.

**(c) Build our own:** an Astro + Workers checkout on the iyzico Checkout Form (company required). No platform fee, but then we own the cart, stock, e-Arşiv invoices and shipping labels. Not worth it at this size.

## What to sell first

| Product | Why first | Watch out |
|---|---|---|
| **Leather straps** | Made in the workshop, no food rules, instalments allowed | Only genuinely made-to-order straps are exempt from the 14-day return right |
| **Beans** | The café's own product | Food registration must cover packaged retail (re-register within 3 months if the activity changes); Turkish label with the roaster's registration number; print the roast date on every bag; ship early in the week; size the box to bill as 1 desi |
| **T-shirts, tote bags** | Easy, good for the brand | Fibre labelling; full 14-day returns |

## Fixed costs at a glance

| Phase | Platform | Payment fee |
|---|---|---|
| 0 | ₺0 | per-link: PayTR (quoted on application; 2.19% welcome rate) or iyzico 4.29% + ₺0.25 |
| 1 | ₺0 | iyzico Link 4.29% + ₺0.25 |
| 2a | ikas Lift ₺55,927/yr | 0% up to ₺75,000 single payment (7-day settlement) |
| 2b | Shopify Basic $19/mo | iyzico 4.29% + ₺0.25 **+ 2%** |

For comparison: the TCMB cap on bank credit-card commission is **3.39%** + BSMV for December 2026. That binds banks; the page doesn't say whether it binds payment institutions.

## Sources

| Topic | Source |
|---|---|
| iyzico | [fees](https://www.iyzico.com/fiyatlandirma) · [documents](https://www.iyzico.com/destek/yardim-merkezi/basvuru/gerekli-evraklar) · [Link API](https://docs.iyzico.com/on-hazirliklar/api-reference-beta/iyzico-link) |
| PayTR | [paytr.com](https://www.paytr.com/) |
| Shopier | [help](https://help.shopier.com/help/shopier-ucretlendirmesi-nasil) |
| ikas | [prices](https://ikas.com/tr/fiyatlar) · [shipping](https://ikas.com/tr/ikas-kargo-anlasmalari) |
| Shopify | [pricing TR](https://www.shopify.com/tr/pricing) |
| Param | [TMSF](https://www.tmsf.org.tr/tr/Basin/List/param-sirketleri-bas%C4%B1n-duyurusu--15-12-2026) |
| TCMB commission cap | [Aralık 2026](https://www.tcmb.gov.tr/wps/wcm/connect/ebe32165-bf61-4bde-b7c8-45ca1ad4775b/%C3%9Cye+%C4%B0%C5%9Fyerlerine+Uygulanacak+Azami+Komisyon+Oranlar%C4%B1+Aral%C4%B1k+2026.pdf?MOD=AJPERES) |
| Aras 2026 tariff | [PDF](https://afd-ep-araskargo-web-dev-aqhjbhbcdgdggsgd.a01.azurefd.net/media/uploads/aras_cargo_standard_price_list_2026_en_3cfe2e7cf0.pdf) |
| Yurtiçi tariff | [PDF](https://www.yurticikargo.com/web_files/yurtici-kargo/Uploads/pdf/Yk-Fiyat-Listesi.pdf) |
