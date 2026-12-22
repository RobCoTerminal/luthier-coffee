# 03 · Domain, DNS and email

The runbook for getting the business onto its own domain, mailboxes and Cloudflare account. Everything here was checked on **18.12.2026**. Prices and policies move, so re-check anything marked with a date before paying for it.

Defaults are mine and can be changed. The [decision log](DECISIONS.md) says why each one was picked and what the alternative was.

---

## 1. Where things stand (checked 18.12.2026)

| | `gitarabak.com` | `luthier.coffee` | `luthiercoffee.com` |
|---|---|---|---|
| Status | Registered 23.11.2022, expires **23.11.2028** | **Not registered** (registry RDAP 404) | Not registered |
| Registrar | GoDaddy, client locks on | — | — |
| DNS | Cloudflare (`dilbert` / `lara.ns.cloudflare.com`), i.e. *somebody's* Cloudflare account | — | — |
| Website | Origin down (Cloudflare 522) | — | — |
| Mail | `MX 10 mx.yandex.net`, `yandex-verification` TXT | — | — |
| Mail auth | **No SPF, no DKIM, no DMARC**, no CAA | — | — |

The workshop's `.com` exists, but nobody knows yet which GoDaddy account and which Cloudflare account hold it. Its mail half-works: Yandex receives, but nothing outbound is authenticated, so anyone can send mail as `@gitarabak.com`. Since April 2023, Yandex 360 has no free tier. If that org is the old free kind, it may already be view-only: it can read mail but not send.

## 2. Target

```
luthier.coffee              site (Worker "luthier"), Google Workspace mail
  www.luthier.coffee        301 → luthier.coffee
  mta-sts.luthier.coffee    MTA-STS policy (Worker "luthier-mta-sts")
  bildirim.luthier.coffee   send-only subdomain for the website form (Cloudflare Email Service)
luthiercoffee.com           301 → luthier.coffee          (optional, $11.17/yr)
gitarabak.com               301 → luthier.coffee/atolye   (once recovered)
                            + Workspace secondary domain, so old addresses keep working
```

All domains live in **one Cloudflare account that the owners own**. The builder works in it as an invited member with their own login.

## 3. Decisions the owners need to make

1. **Which name leads.** My default is `luthier.coffee`: it matches the cups, it's still unregistered (about $37.20/yr), and it doesn't wait on recovering the `.com`. The research lane argued for `gitarabak.com`: it's older, it's a `.com`, and it reads more credibly to guitar brands. Both work. See D1.
2. **Mail host.** My default is Google Workspace Business Starter: priced in TRY, groups and aliases included, and what most brands' own mail runs on. It isn't the cheapest. Zoho Mail Lite is US$1/user/month (about ₺51), and Proton Mail Essentials costs about 5× Google but has Swiss jurisdiction and zero-access storage. See D5.
3. **How many seats.** One seat plus free aliases is enough to start. Add a second when the café lead needs their own login.
4. **Registrant name** for every domain: the person or company that legally holds it. Use the business's correct legal name from the start, because changing it later starts a 60-day transfer lock.

---

## 4. Step by step

The order matters: steps 1–6 get the site and mail live on the new domain without waiting on the `.com`, and step 7 hardens mail right after. Steps 8–9 run in parallel and can take weeks.

### Step 1 · The Cloudflare account (owner, 20 min)

- **The owner** creates the account and becomes its **Super Administrator**. The login email must **not** be on any domain the account manages, so a Gmail or iCloud address is fine. Otherwise a DNS or mail mistake can lock them out of their own registrar.
- 2FA: register a **hardware key** (or Touch ID / Windows Hello) **and** an authenticator app. Print the backup codes and store them offline. Without them, recovery takes 3–5 days and Cloudflare staff generally won't bypass 2FA ([docs](https://developers.cloudflare.com/fundamentals/user-profiles/account-recovery/)).
- Add the business card as the **primary** payment method. Registrar only ever charges the primary method, in USD. Ask the accountant about reverse-charge KDV on foreign services.
- Invite the builder by email with a role:
  - **Administrator** can do everything except members and billing. It *can* unlock domains and pull transfer codes ([roles](https://developers.cloudflare.com/fundamentals/manage-members/roles/)).
  - For a tighter split, give **DNS + Workers Platform Admin** and keep registrar actions with the owner.
- Turn on **2FA Enforcement** for members.

### Step 2 · Register the domain (owner, 10 min)

1. Domain Registration → Register → search `luthier.coffee`.
2. **Check the price shown for that exact name.** The standard `.coffee` price at Cloudflare is **$37.20/yr, and renewal costs the same** ([cfdomainpricing](https://cfdomainpricing.com/), cross-checked against Porkbun's at-cost list). If it shows higher, the registry has marked it *premium*. Premium `.coffee` prices usually stay high at renewal too, so stop and decide again.
3. Optional: `luthiercoffee.com`, at **$11.17/yr** (Verisign $10.97 + ICANN $0.20 since 1.11.2026). It catches people who type `.com`.
4. Registrant: the business's legal name, with an inbox the owner controls. WHOIS redaction is on by default and free.
5. Confirm auto-renew is on, and turn on **DNSSEC** (one click, takes 1–2 days).

Cloudflare Registrar requires Cloudflare DNS, and it can't register `.tr` / `.com.tr` or Turkish-character names ([TLD list](https://developers.cloudflare.com/registrar/top-level-domains/)). A defensive `luthier.com.tr` would need a TRABIS-accredited registrar such as METUnic: **₺109 first year, ₺299/yr after, + KDV** (price list dated 28.04.2026). That's optional, and it must be registered in the correct legal name.

### Step 3 · Put the site on it (builder, 15 min)

1. Connect the GitHub repo in **Workers & Pages → Create → Import a repository**.
   - Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
   - Node comes from `.nvmrc`.
2. The first deploy lands on `luthier.<account>.workers.dev`. Check it there.
3. Run `npm run yayin`: it lists what still has to be settled before strangers see the site. Then, in `wrangler.jsonc`, uncomment the `routes` line (`luthier.coffee`, `custom_domain: true`) and push. Cloudflare creates the DNS record and certificate itself.
4. **www**:
   - Add `A www 192.0.2.1`, **proxied** (a placeholder; it never gets reached).
   - Add **Rules → Redirect Rules → Single Redirect**: when hostname equals `www.luthier.coffee`, redirect dynamically to `concat("https://luthier.coffee", http.request.uri.path)`, status 301, preserve query string.
5. Leave Web Analytics **off**: adding a site there turns on automatic script injection by default ([docs](https://developers.cloudflare.com/web-analytics/get-started/)). The dashboard's own traffic numbers need nothing on the page.

### Step 4 · Google Workspace (owner + builder, 45 min)

1. Sign up at [workspace.google.com/intl/tr-TR](https://workspace.google.com/intl/tr-TR/business) with `luthier.coffee`.
   - Plan: **Business Starter**, **1-year commitment: ₺71.20 / user / month** (flexible: ₺85.40), 30 GB per user.
   - Prices shown 18.12.2026; the checkout page has the final figure.
2. Billing → Payment accounts → choose **Business** account type. Google then adds no KDV and the business self-assesses 20% (reverse charge) ([Google](https://knowledge.workspace.google.com/admin/billing/taxes-in-your-region?hl=en)). Whether that KDV is deductible depends on the tax regime, so ask the accountant.
3. Verify the domain with the TXT record Google gives (`google-site-verification=…`).
4. Add the mail records from the table in [Step 5](#step-5--dns-records-for-luthiercoffee): MX, SPF, then generate DKIM (2048-bit) in Admin → Apps → Gmail → Authenticate email, add the TXT and press *Start authentication*, then DMARC at `p=none`.
5. Turn on **Cloudflare DMARC Management** for the zone (free, all plans). It creates the `rua` address and a dashboard of who sends as the domain.
6. Admin → Security → Authentication → **2-Step Verification**: allow it, give each person a week, then set **Enforcement: On**. Each person registers a passkey or security key plus the Google Authenticator app, and prints their backup codes.

**Address scheme** (ASCII only; [about 71% of mail servers](https://icann.org/ua-evaluations-en) can't take `ş`/`ğ`/`ı` in addresses):

| Address | Kind | For |
|---|---|---|
| `<first-name>@` | user (seat) | each person's own mail; outreach goes from here, not a role address |
| `merhaba@` | group, both people | general, website "Genel" form |
| `atolye@` | alias on the luthier's seat | repair intake, website "Atölye" form |
| `isbirligi@` | group | brands, website "İş birliği" form |
| `hello@` | alias → `merhaba@` | English-speaking brands |
| `kvkk@` | alias | data requests (named in the KVKK notice) |
| `siparis@` | alias, later | beans / merch orders |
| `tls-rpt@` | alias | MTA-STS reports |

`postmaster` and `abuse` are reserved in Workspace. **Groups that receive website mail must allow external posting** (Groups → Settings → *Who can post: Anyone on the web*). If they don't, Cloudflare's verification email and the form mail bounce.

### Step 5 · DNS records for `luthier.coffee`

| Type | Name | Content | Proxy | When |
|---|---|---|---|---|
| Worker | `@` | Worker `luthier` (custom domain) | auto | Step 3 |
| A | `www` | `192.0.2.1` | **proxied** | Step 3 |
| TXT | `@` | `google-site-verification=…` | — | Step 4 |
| MX | `@` | `smtp.google.com`, priority **1** | — | Step 4 |
| TXT | `@` | `v=spf1 include:_spf.google.com ~all` | — | Step 4 |
| TXT | `google._domainkey` | `v=DKIM1; k=rsa; p=…` (from Admin console) | — | Step 4 |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:<Cloudflare DMARC address>` | — | Step 4 |
| (auto) | `cf-bounce.bildirim`, `cf-bounce._domainkey.bildirim`, `_dmarc.bildirim` | added by Email Service onboarding | — | Step 6 |
| Worker | `mta-sts` | Worker `luthier-mta-sts` (custom domain) | auto | Step 7 |
| TXT | `_mta-sts` | `v=STSv1; id=2026121801` | — | Step 7 |
| TXT | `_smtp._tls` | `v=TLSRPTv1; rua=mailto:tls-rpt@luthier.coffee` | — | Step 7 |

Only one SPF record may exist at `@`. If another sender is ever added (for example a shop platform), extend the same record rather than adding a second.

### Step 6 · The website form's mail (builder, 20 min)

The form Worker sends through Cloudflare's **Email Service** `send_email` binding. On Workers Free it can only deliver to **verified destination addresses**, which suits us, because it only ever mails the business's own inboxes ([limits](https://developers.cloudflare.com/email-service/platform/pricing/)).

1. **Compute → Email Service → Email Sending → Onboard domain**: onboard the subdomain **`bildirim.luthier.coffee`**, not the apex.
   - Onboarding adds `p=reject` DMARC on whatever domain you onboard, if that domain has none. On a subdomain it can't touch the apex, where Workspace sends real mail ([docs](https://developers.cloudflare.com/email-service/configuration/domains/)).
2. **Email Routing → Destination addresses**: add `merhaba@`, `atolye@`, `isbirligi@` and click the verification links that arrive in Workspace.
3. In `wrangler.jsonc`, uncomment the `send_email` block. It already restricts the sender to `form@bildirim.luthier.coffee` and the recipients to those three. In `src/data/site.ts`, set `email.hazir: true`: until then the forms open WhatsApp and no address is printed. Push.
4. Send one form of each kind from the live site and check that each lands in the right inbox, with *Reply* going to the visitor (when they entered an e-mail address). Then delete the `email` line from `teyit`.

Don't turn on **Email Routing** (inbound) for the apex: it requires Cloudflare MX and would take mail away from Workspace.

The form was tested locally with `wrangler dev` on 18.12.2026:
- A valid submission sends.
- Honeypot and too-fast submissions get a fake success and send nothing.
- Missing consent and missing fields return Turkish errors.
- Turkish characters survive intact.

### Step 7 · MTA-STS and TLS reports (builder, 10 min)

MTA-STS tells other mail servers to deliver to Google only over verified TLS.

1. `cd ops/mta-sts && npx wrangler deploy`. This puts the policy at `https://mta-sts.luthier.coffee/.well-known/mta-sts.txt` in **testing** mode.
2. Add the `_mta-sts` and `_smtp._tls` records from [Step 5](#step-5--dns-records-for-luthiercoffee).
3. Check after a day: [Hardenize](https://www.hardenize.com/) or `curl https://mta-sts.luthier.coffee/.well-known/mta-sts.txt`.

**Do not** use Cloudflare's one-click MTA-STS. It serves `mode: enforce` for `*.mx.cloudflare.net` only, and on a Google-MX domain it would make senders refuse delivery ([docs](https://developers.cloudflare.com/dmarc-management/)).

### Step 8 · Get `gitarabak.com` back (owner, days to weeks)

Nothing is urgent here: the domain runs until 23.11.2028. The goal is that the business controls both the registration and the DNS.

1. **Find the accounts.**
   - Search every inbox the owners have used for "GoDaddy" (renewal notices, "verify your contact") and "Cloudflare".
   - The `dilbert`/`lara` nameserver pair is unique to one Cloudflare account. Whoever set up the site in 2022 probably holds it.
2. **If it's in someone else's GoDaddy account**, ask them to push it. Otherwise use GoDaddy's routes ([help](https://www.godaddy.com/help/regain-access-to-my-account-when-i-do-not-have-access-to-the-original-account-email-address-43013)):
   - Retrieve Username, with the account email plus one domain in the account.
   - *Can't access your email?*, which needs a photo ID and possibly a biometric check, with a reply within 48 h.
   - **Account Recovery → Domain Access**, if the owner is the registrant but the account belongs to someone else (a former designer, for example).
3. **Move the DNS zone** into the business's Cloudflare account. There is no self-service move for a plain zone ([docs](https://developers.cloudflare.com/fundamentals/manage-domains/move-domain/)):
   1. Copy every existing record first: the Yandex MX, `yandex-verification` and anything else. Losing them silently breaks the current mail.
   2. Add the site in the new account.
   3. Enter the records by hand and don't trust the scan, because scans import proxied records that can throw 1000-series errors.
   4. At GoDaddy, change the nameservers to the new pair.
   5. Wait for *Active*.
4. **Transfer the registration** to Cloudflare. It must be done from the account that holds the Active zone:
   1. At GoDaddy, remove any DNSSEC DS record and wait 24 h.
   2. Turn the transfer lock off.
   3. Set Domain Protection to none.
   4. Get the auth code: Domain → Transfer → Transfer to another registrar.
   5. In Cloudflare, enter it under Domain Registration → Transfer Domains.

   The transfer adds a year (to Nov 2029) at **$11.17**. Renewals then cost $11.17 instead of GoDaddy's **$23.19**.
5. **Then** fix the registrant details at Cloudflare, ticking the 60-day-lock opt-out. Do this *after* the transfer: changing the registrant first starts a 60-day lock.
6. Turn on DNSSEC.
7. Add a **Bulk Redirect**: `gitarabak.com/*` and `www.gitarabak.com/*` → `https://luthier.coffee/atolye`, 301, keeping the path. Redirects only work on proxied hostnames, so add `A @ 192.0.2.1` and `A www 192.0.2.1`, both proxied.

GoDaddy turns off its domain privacy during transfer-out. Whether the contact data then shows in public WHOIS depends on GoDaddy's redaction, which I couldn't verify. Keep that window short.

### Step 9 · Old Yandex mail (only if there's mail worth keeping)

1. The owner opens the Yandex 360 admin panel and checks: paid or view-only? Which mailboxes, aliases and forwards exist?
2. **List every account that uses an `@gitarabak.com` address** for login or recovery: Instagram, the bank, suppliers, Google Maps, GoDaddy. Losing that mail can lock them out.
3. Test an IMAP login with a Yandex **app password**:
   - Server `imap.yandex.com:993`, SSL.
   - Enable IMAP and app passwords in Yandex Mail settings.
4. Take an offline backup, for example with Thunderbird.
5. In Workspace, add `gitarabak.com` as a **secondary domain**, so each user also gets `<name>@gitarabak.com`. Run Admin → Data → **Data Migration (New)** → IMAP from Yandex.
6. Lower the MX TTL a day ahead, then swap the MX to `smtp.google.com`, add SPF, DKIM and DMARC for `gitarabak.com` as in [Step 5](#step-5--dns-records-for-luthiercoffee), and run a delta migration.
7. Keep the Yandex org alive for two weeks. Then remove the `yandex-verification` TXT and cancel.

### Step 10 · Tighten, then leave it alone

| When | What |
|---|---|
| After 2–4 weeks of clean DMARC reports | `_dmarc` → `p=quarantine`, then a few weeks later `p=reject` |
| After 2–4 weeks of clean TLS reports | `ops/mta-sts/worker.ts` → `MODE = 'enforce'`, redeploy, bump `id` in `_mta-sts` |
| Any domain that sends no mail (`luthiercoffee.com`) | Null MX `MX @ . 0`, `TXT @ "v=spf1 -all"`, `TXT _dmarc "v=DMARC1; p=reject"` so nobody can spoof it |
| Yearly | Check auto-renew, the payment card, and that the owner can still log in with the hardware key |

Skip **BIMI** (a logo in the Gmail inbox) for now. It costs about **$1,100–1,750 a year**, and the checkmark needs a registered trademark ([Google](https://knowledge.workspace.google.com/admin/security/set-up-bimi?hl=en)).

---

## 5. Running costs

| Item | Cost | Note |
|---|---|---|
| `luthier.coffee` | $37.20 / yr | same at renewal, if not premium |
| `luthiercoffee.com` | $11.17 / yr | optional |
| `gitarabak.com` | $11.17 / yr after transfer | GoDaddy renewal is $23.19 |
| Workspace Business Starter | ₺71.20 / user / month (annual) | + 20% KDV self-assessed |
| Cloudflare Workers, DNS, DMARC Management, Email Service sends to own inboxes | ₺0 | Workers Free: static pages are free and unlimited, and the form uses a tiny fraction of 100,000 requests/day |

With one seat, `luthier.coffee` and `luthiercoffee.com`, that's about **$48 a year plus ₺854 a year**, before KDV. Add $11.17 once `gitarabak.com` is transferred.

## 6. Data protection note (KVKK)

Workspace, Cloudflare and any other foreign host count as a **transfer of personal data abroad** under KVKK Art. 9. Since the 2024 amendment, the usual route is the Board's **standard contract**, notified to the Authority **within five business days** of signing ([KVKK](https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim)). Whether Google and Cloudflare will sign the Turkish text with a small business, or whether their own terms are enough, is a question for a KVKK lawyer. See [06-legal-checklist.md](06-legal-checklist.md).
