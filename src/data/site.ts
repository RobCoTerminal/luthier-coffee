/**
 * Single source of truth for names, contact details and hours on the site.
 * Change a value here and every page, the footer and the JSON-LD follow.
 * Update by hand: brand/email-signature.*, public/_redirects (Instagram
 * short links) and the MAIL_* vars in wrangler.jsonc (form routing).
 *
 * TEYİT (to confirm): anything in `teyit` below is a draft or comes from a
 * public listing and has not been confirmed by the owners. Dev builds outline
 * those spots on the page; `npm run teyit` prints the list. Deleting a line
 * once it is confirmed is also what publishes the café's hours and the KVKK
 * transfer sentence: until then the site leaves them out.
 */

export type DayHours = { days: number[]; open: string; close: string };

export const site = {
  // — brand architecture (default; see docs/DECISIONS.md D1) —
  house: {
    name: 'Luthier',
    descriptor: 'Coffee & Workshop', // as printed on the cups
    descriptorTr: 'Kahve ve gitar atölyesi',
  },
  lanes: {
    atolye: {
      name: 'Gitarabak',
      label: 'Atölye',
      descriptor: 'Gitar bakım, onarım ve ayar atölyesi',
      instagram: 'gitarabak',
    },
    kahve: {
      name: 'Luthier Coffee',
      label: 'Kahve',
      descriptor: 'Kahve barı',
      instagram: 'luthier.coffee',
    },
  },

  // — where —
  address: {
    street: 'Şehit Kadir Turunç Sk. No:37',
    corner: 'Prof. Dr. Yusuf Vardar Sk. köşesi',
    altStreet: 'Prof. Dr. Yusuf Vardar Sk. No:16/A',
    neighbourhood: 'Bostanlı',
    district: 'Karşıyaka',
    city: 'İzmir',
    postalCode: '35590',
    country: 'TR',
  },
  geo: { lat: 38.454437, lng: 27.102812, plusCode: '8GC9F433+Q4' },
  landmark: { name: 'Bostanlı Vapur İskelesi', metres: 520, walkMinutes: 7 },

  // — how —
  phone: { e164: '+905326201080', display: '0532 620 10 80' },
  whatsapp: '905326201080',
  email: {
    // Turn on once the mailboxes and the Worker's mail binding exist (docs/03, steps 4–6).
    // While false, no @luthier.coffee address is printed and the forms open
    // WhatsApp with the message filled in, so nothing a visitor writes is lost.
    hazir: false as boolean,
    general: 'merhaba@luthier.coffee',
    atolye: 'atolye@luthier.coffee',
    collab: 'isbirligi@luthier.coffee',
  },
  social: {
    instagramAtolye: 'https://www.instagram.com/gitarabak/',
    instagramKahve: 'https://www.instagram.com/luthier.coffee/',
  },
  maps: {
    google: 'https://www.google.com/maps/search/?api=1&query=38.454437%2C27.102812',
    apple: 'https://maps.apple.com/?ll=38.454437,27.102812&q=Luthier',
    yandex: 'https://yandex.com.tr/harita/?pt=27.102812,38.454437&z=18&l=map',
  },

  // — when (0 = Pazar … 6 = Cumartesi), Europe/Istanbul —
  hours: {
    atolye: [
      { days: [1, 2, 3, 4, 5], open: '10:00', close: '17:00' },
      { days: [6], open: '12:00', close: '17:00' },
    ] as DayHours[],
    kahve: [
      { days: [1, 2, 3, 4, 5], open: '10:00', close: '17:00' },
      { days: [6], open: '12:00', close: '17:00' },
    ] as DayHours[],
  },
  timeZone: 'Europe/Istanbul',

  // — legal identity (fill in from the tax/trade registration) —
  legal: {
    unvan: '', // e.g. "Ad Soyad – Gitarabak" (şahıs) or "… Ltd. Şti."
    tur: '' as '' | 'esnaf' | 'tacir', // esnaf shows name + VKN, tacir shows unvan + MERSİS (6563 / ETHS Yön. m.5)
    vergiDairesi: '',
    vergiNo: '',
    mersis: '',
    kep: '', // required only once the site takes orders (docs/06)
    kvkkEposta: 'kvkk@luthier.coffee',
  },

  // — web —
  url: 'https://luthier.coffee',
  locale: 'tr_TR',
} as const;

/** Facts that still need the owners' confirmation, keyed by where they show. */
export const teyit: Record<string, string> = {
  'hours.kahve':
    'Kahve barının saatleri: Google kaydında yok. Bu satır silinene kadar site saat yazmaz, “gelmeden önce ara” der. hours.kahve içindekiler atölyenin saatleridir, silmeden önce düzeltin.',
  'hours.atolye': 'Atölye saatleri Gitarabak Google kaydından alındı (18.12.2026).',
  'address.street':
    'Aynı mekân, iki Google kaydı (teyit edildi, 18.12.2026): Luthier · Şht. Kadir Turunç Sk. No:37 ve Gitarabak · Prof. Dr. Yusuf Vardar Sk. No:16/A. Fatura ve künyede hangi adres kullanılacak?',
  whatsapp: '0532 620 10 80 WhatsApp’ta mı? (Gitarabak Google kaydındaki numara.)',
  email:
    'E-posta adresleri henüz yok. Kurulup denenince site.ts içinde email.hazir: true yapın; o zamana kadar formlar WhatsApp’ı açar ve adresler görünmez.',
  'atolye.hizmetler':
    'Hizmet listesi fotoğraflardaki işlerden derlendi (perde, eşik, elektronik, Floyd Rose, parça gitar, deri kayış). Usta onaylamalı.',
  'atolye.fiyatlar': 'Fiyatlar boş bırakıldı; isteğe bağlı “başlangıç” fiyatları eklenebilir.',
  'kahve.menu': 'Menü kalemleri tezgâhtaki kara tahtadan okundu; fiyatlar okunamadı.',
  'kahve.cekirdek':
    'Rafta Motifka ve bir başka kavurucunun paketleri var; servis edilen çekirdekler teyit edilmeli.',
  hikaye: 'Hikâye metni taslaktır: kuruluş yılı, ustanın adı ve geçmişi teyit edilecek.',
  'legal.unvan':
    'Veri sorumlusunun unvanı, vergi dairesi ve numarası (KVKK metni ve ileride e-ticaret künyesi için).',
  'foto.izin': 'Fotoğraflardaki kişilerden kullanım izni alınmalı.',
  'dukkan.durum':
    'Çekirdek, kayış ya da tişört şu an tezgâhta satılıyor mu? Satılıyorsa ilgili dosyada durum: stokta yapın; sayfa satış metnine ve “Mesajla sipariş” düğmesine kendiliğinden geçer.',
  'kvkk.aktarim':
    'Yurt dışı aktarım cümlesi: Cloudflare ve Google ile KVKK standart sözleşmesi imzalanıp 5 iş günü içinde Kuruma bildirildi mi? Bu satır silinene kadar metin aktarımı anlatır ama güvenceyi yazmaz. Bir KVKK avukatına sorulmalı (docs/06).',
};

/** The ones to settle before the site goes public; the rest can follow. `npm run yayin` checks them. */
export const yayindanOnce = [
  'whatsapp',
  'legal.unvan',
  'kvkk.aktarim',
  'foto.izin',
  'hikaye',
  'atolye.hizmetler',
];

/** The café's hours are shown only once the owners confirm them. */
export const barSaatleriBelli = !('hours.kahve' in teyit);

export const isDev = import.meta.env.DEV;
/** Spread onto an element to outline it in dev builds only. */
export const t = (key: string) =>
  isDev && key in teyit ? { 'data-teyit': key, title: teyit[key] } : {};

export const dayNames = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

/** Group hours into human ranges: "Pazartesi–Cuma 10.00–17.00". Days are spelled out:
 *  TDK lists no weekday abbreviations. */
export function hoursRows(rows: readonly DayHours[]) {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const out: { label: string; value: string }[] = [];
  const byDay = new Map<number, string>();
  for (const r of rows)
    for (const d of r.days) byDay.set(d, `${fmtTime(r.open)}\u2009–\u2009${fmtTime(r.close)}`);
  let i = 0;
  while (i < order.length) {
    const v = byDay.get(order[i]) ?? 'Kapalı';
    let j = i;
    while (j + 1 < order.length && (byDay.get(order[j + 1]) ?? 'Kapalı') === v) j++;
    const label = i === j ? dayNames[order[i]] : `${dayNames[order[i]]}–${dayNames[order[j]]}`;
    out.push({ label, value: v });
    i = j + 1;
  }
  return out;
}

/** Turkish convention writes times with a full stop: 10.00 (TDK). */
export const fmtTime = (hhmm: string) => hhmm.replace(':', '.');

export const fullAddress = () =>
  `${site.address.street}, ${site.address.neighbourhood}, ${site.address.postalCode} ${site.address.district}/${site.address.city}`;
