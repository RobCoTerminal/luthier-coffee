# 06 · Legal checklist (Türkiye)

What the law asks of this business online, in two stages:
- **A**: the site as it is now, a showcase with forms and no sales.
- **B**: before the first online order.

Researched on **18.12.2026** from the Resmî Gazete, mevzuat.gov.tr, KVKK, Ticaret Bakanlığı and GİB texts (sources at the end of each item).

This is a checklist, not legal advice. The items marked ⚖︎ need a lawyer or the accountant (*mali müşavir*), because the answer depends on facts I don't have:
- the legal form (*esnaf* or *tacir*),
- the tax regime,
- what the food registration covers.

Fines are revalued every 1 January. Any amount below is for the year stated.

---

## A · Now: showcase site, no sales

| # | Item | Status in this repo | Law |
|---|---|---|---|
| A1 | **Name the business** on the site. Every commercial communication must say who it's from. | Künye block on `/iletisim`. Unvan, VKN and MERSİS are empty until filled in `site.ts → legal` | 6563 m.5 |
| A2 | **Privacy notice** (*aydınlatma metni*) at every form: controller, purposes, recipients (including abroad), legal basis, method, Art. 11 rights | `/kvkk`, linked from every form | KVKK m.10; Aydınlatma Tebliği (RG 10.03.2018) |
| A3 | **No consent box for answering messages.** The form asks only *"okudum"* (I have read); the notice says that box is not consent. Under Kurul decision **2026/347** (RG 24.03.2026), a notice is acknowledged as read, never "accepted", and consent isn't requested where another basis applies. | Done: the form label, the KVKK text and the Worker error wording | KVKK Kurul 2026/347 |
| A4 | **Cookies.** The site sets none, so no banner is needed. A cookie page is published anyway. If analytics are ever added, they must be first-party or cookieless with masked IPs. Embeds (Instagram, YouTube, Google Maps) set third-party cookies that need *açık rıza*, which is why the site links to them instead and draws its own map. | Done: `/cerezler`, no embeds | KVKK Çerez Rehberi (Temmuz 2025) |
| A5 | ⚖︎ **Transfers abroad.** Cloudflare (hosting, form transit) and Google Workspace (mail) process data outside Türkiye. KVKK has published no adequacy decision. Cloudflare's DPA (v6.3) has no KVKK clause. The fallback is the Kurul's **standard contract**, notified to KVKK **within 5 business days** of signing. Daily form traffic is regular, not "incidental", so the Art. 9(6) exceptions don't fit. **2026 fine for not notifying a standard contract: about ₺90,308 to ₺1.8 million.** | The KVKK page names both providers. The sentence about the safeguard is under `teyit` until a lawyer confirms the route | KVKK m.9 (Law 7499, 2024); Yönetmelik RG 10.07.2024 |
| A6 | **VERBİS registration:** almost certainly **exempt** (fewer than 50 staff *and* balance sheet under ₺100M, main activity not special-category data). The notice and security duties still apply. | Nothing to do | Kurul 2023/1154 |
| A7 | **Data security basics.** The form stores nothing; mail sits in Workspace with 2FA; the Cloudflare account has hardware keys. | See [03](03-domain-dns-email.md) step 1 | KVKK m.12 |
| A8 | **Café premises:** a price list **at the entrance and on the tables** (a QR code is allowed, but print one on request); **no service, table or cover charge** (banned since 30.01.2026); display the food business **karekod** (free at guvenilirgida.tarimorman.gov.tr, enforced since 28.07.2025). | Off-site. The site doesn't publish prices until they're confirmed | Fiyat Etiketi Yön. (RG 19.12.2023, 11.10.2025, 30.01.2026) |
| A9 | **Brand outreach by email** (see [07](07-collaborations.md)): register the business as a sender in **İYS**. Before writing to a company address, upload it to İYS and check it hasn't refused messages. Every message names the sender and offers a free opt-out. Business recipients are exempt from *prior consent* but not from İYS. Whether a one-off partnership pitch counts as a "commercial electronic message" is unclear; the safe reading is that it does. | Off-site, on iys.org.tr with e-Devlet | 6563 m.6, m.8; Yön. RG 04.01.2020 m.5–7 |
| A10 | **Photos of people:** written consent from anyone recognisable; no identifiable children. | Two children's photos are blurred; `foto.izin` is under `teyit` | KVKK m.5; personality rights |

## B · Before the first online order

A site counts as e-commerce once it **takes orders**, even with zero sales. Everything below is due **before** the first order.

| # | Item | Notes | Law |
|---|---|---|---|
| B1 | **KEP address** (*kayıtlı elektronik posta*) | From a licensed KEP provider; goes in the künye and into ETBİS | ETHS Yön. m.5(1)(b) |
| B2 | **ETBİS registration** via e-Devlet, declaring every domain that sells | Free, no paperwork. Report changes within 30 days. **2027 fine for not registering: ₺182,927–914,644** (RG 16.12.2026, no. 33462). Not needed if selling *only* through a domestic marketplace or *only* via social media or WhatsApp (Ministry FAQ Q11, Q16). | ETBİS Tebliği (2017); 6563 m.12 |
| B3 | **Full künye under "İletişim":** tacir: trade name, MERSİS, address; esnaf: name, VKN, address. Plus KEP, e-mail, phone, registered trademark if any, and chamber membership with its rules of conduct. | The künye block already reads these fields; fill `legal.tur`, `unvan`, `mersis` / `vergiNo`, `kep` | ETHS Yön. m.5 |
| B4 | **Ordering guide** (*işlem rehberi*): the technical steps to order, whether the contract is stored, how to fix input errors, privacy, dispute options | A page on the site, or the shop platform's | ETHS Yön. m.7 |
| B5 | **Pre-contract information form** (*ön bilgilendirme*): at least 12 pt, on a durable medium, **confirmed by the buyer**, otherwise there's no contract. Contents: total price including tax, delivery cost, withdrawal terms, **the named return carrier**, and dispute routes (consumer arbitration committee, or court after mandatory mediation). | The return-carrier and mediation lines are new since 01.01.2026; older templates lack them | Mesafeli Sözleşmeler Yön. m.5–7 (as amended RG 24.05.2025) |
| B6 | **Distance sales contract**, and an order button that makes clear the order means paying. Confirm the order without delay. Keep records **3 years**. | | Mesafeli m.8, m.20; ETHS Yön. m.8–9 |
| B7 | **Withdrawal (cayma): 14 days**, no reason needed. **Returns through the named carrier are free to the buyer**, and if no carrier is named, no return fee at all. The buyer sends goods back within **14 days** (was 10). Refund within 14 days, in one payment, to the original method. | Rules from 01.01.2026 | Mesafeli m.9, 12, 13 |
| B8 | **Exceptions, narrowly:** genuinely **made-to-order straps** (15(1)(b)), **opened coffee bags** (15(1)(ç), hygiene). Stock straps, clothing and **unopened coffee keep the full 14 days**. Don't write "no returns on food". | The exception list changed in 2025–26: one repealed, three annulled by the Danıştay on 06.05.2026 | Mesafeli m.15 |
| B9 | **Delivery** within the promised time, **at most 30 days**. If delivery becomes impossible, notify within 3 days and refund within 14. Being out of stock is not "impossible". | | Mesafeli m.16 |
| B10 | ⚖︎ **Invoicing:** **from 01.01.2027 every invoice is e-Arşiv**, whatever the amount, also for *işletme hesabı* and *basit usul* taxpayers. Online-sale invoices are delivered electronically and state *"Bu satış internet üzerinden yapılmıştır."*, plus the web address, payment method and date, carrier, and a return section. The **e-Fatura** duty for online sellers starts at **₺500,000** gross sales. | GİB portal or a private integrator; the accountant decides | VUK 509 (GİB 2026 consolidated) |
| B11 | **Prices** in TL, **tax-inclusive**, with unit price. A discount must reference the lowest price of the previous **10 days** (goods, since 11.10.2025). | | Fiyat Etiketi Yön. m.5, m.9 |
| B12 | ⚖︎ **Coffee as a food product:** check that the food registration (*kayıt*) covers **retail sale of packaged coffee**, and roasting or packing if done in-house. If the activity changes, the certificate lapses and a new application is due **within 3 months**. | İl/İlçe Tarım ve Orman Müdürlüğü | Gıda İşl. Kayıt ve Onay Yön. m.6(4) |
| B13 | **Coffee labels** in Turkish: name, net quantity, best-before, storage, responsible operator's name and address, **the roaster's or packer's registration number**, origin where required. Online, every mandatory item except the date must be shown before purchase. If you sell another roaster's beans under your name, you are the responsible operator. | The `cekirdekler` content model has fields for origin, process, roast, notes and weight; add the registration number before selling | TGK Etiketleme Yön. (RG 26.01.2017) m.9, 12, 17; Kahve Tebliği 2016/7 |
| B14 | **Textile merch:** fibre-content labelling | Not researched in depth; check before selling clothing | Tekstil etiketleme mevzuatı |
| B15 | **Order emails** (confirmation, shipping) need no İYS consent. A **newsletter** does: record consent in İYS within 3 business days. | | 6563 m.6; Yön. m.7 |

**The quicker route:** sell first through a domestic marketplace, or take orders by Instagram or WhatsApp. That means no ETBİS. The distance-sale withdrawal rules, labelling and e-Arşiv still apply. The cost is less control and more third-party data sharing. See [05](05-commerce-roadmap.md).

---

## Sources

| Topic | Source |
|---|---|
| E-commerce regulation | Elektronik Ticaret Aracı Hizmet Sağlayıcı ve Elektronik Ticaret Hizmet Sağlayıcılar Hakkında Yönetmelik, [RG 29.12.2022 no. 32058](https://www.resmigazete.gov.tr/eskiler/2022/12/20221229-5.htm). It replaced the 2015 text, so templates built on the 2015 text are out of date. |
| Law 6563 | [mevzuat.gov.tr](https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6563.htm); 2027 fine table in [RG 16.12.2026 no. 33462](https://www.resmigazete.gov.tr/eskiler/2026/12/20261216-7.htm) |
| ETBİS | [Ticaret Bakanlığı FAQ](https://ticaret.gov.tr/ic-ticaret/sikca-sorulan-sorular/elektronik-ticaret) |
| Distance sales | Mesafeli Sözleşmeler Yönetmeliği, [RG 27.11.2014](https://resmigazete.gov.tr/eskiler/2014/11/20141127-6.htm), amended [RG 24.05.2025](https://www.resmigazete.gov.tr/eskiler/2025/05/20250524-2.htm) |
| KVKK | [Law 6698](https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law); [Çerez Rehberi](https://kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber); [standard contracts](https://kvkk.gov.tr/Icerik/7991/Standard-Contracts); [VERBİS threshold](https://www.kvkk.gov.tr/Icerik/7646/Kamuoyu-Duyurusu-Veri-Sorumlulari-Siciline-Kayit-Yukumlulugune-Iliskin-Istisna-Kriterinde-Degisiklik-Yapilmasi-Hakkinda-); decision 2026/347 in [RG 24.03.2026](https://www.resmigazete.gov.tr/eskiler/2026/03/20260324-3.pdf). The decision's content is from secondary sources because the RG copy is a scan. |
| İYS | Ticari İletişim ve Ticari Elektronik İletiler Hakkında Yönetmelik, amended [RG 04.01.2020](https://www.turmob.org.tr/arsiv/mbs/resmigazete/30998-30998-1.pdf); [iys.org.tr](https://iys.org.tr) |
| Food | [TGK Etiketleme](https://www.resmigazete.gov.tr/eskiler/2017/01/20170126M1-6.htm); [Kahve Tebliği](https://www.resmigazete.gov.tr/eskiler/2016/03/20160303-2.htm); [karekod](https://www.tarimorman.gov.tr/Konu/2252/gida-isletmelerinde-karekod-uygulamasi) |
| Invoicing | [VUK 509, GİB 2026 consolidated](https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=MEVZUAT_TEBLIGLER%2FUNIVERSAL%2F2026%2FMEVZUAT_TEBLIGLER_2026_VukTeb509_Guncel.pdf) |
| Prices | Fiyat Etiketi Yönetmeliği, [RG 28.06.2014](https://www.resmigazete.gov.tr/eskiler/2014/06/20140628-2.htm), amendments [RG 19.12.2023](https://www.resmigazete.gov.tr/eskiler/2023/12/20231219-3.htm) and later |
