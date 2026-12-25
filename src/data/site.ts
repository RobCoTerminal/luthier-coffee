/**
 * Names, contact details and hours: the single source for every page and the JSON-LD.
 * Update by hand alongside it: brand/email-signature.*, public/_redirects, vars in wrangler.jsonc.
 */
import type { OpeningHours } from '~/lib/hours';

export type Lane = 'workshop' | 'cafe';

export const site = {
  url: 'https://luthier.coffee',
  locale: 'tr_TR',

  house: {
    name: 'Luthier',
    descriptor: 'Coffee & Workshop',
    descriptorTr: 'Kahve ve gitar atölyesi',
  },
  lanes: {
    workshop: {
      name: 'Gitarabak',
      label: 'Atölye',
      descriptor: 'Gitar bakım, onarım ve ayar atölyesi',
      instagram: 'gitarabak',
    },
    cafe: {
      name: 'Luthier Coffee',
      instagram: 'luthier.coffee',
    },
  },

  address: {
    street: 'Şehit Kadir Turunç Sk. No:37',
    corner: 'Prof. Dr. Yusuf Vardar Sk. köşesi',
    neighbourhood: 'Bostanlı',
    district: 'Karşıyaka',
    city: 'İzmir',
    postalCode: '35590',
    country: 'TR',
  },
  geo: { lat: 38.454437, lng: 27.102812 },
  landmark: { name: 'Bostanlı Vapur İskelesi', walkMinutes: 7 },

  phone: { e164: '+905326201080', display: '0532 620 10 80' },
  whatsapp: '905326201080',
  email: {
    // While false, no address is shown and the forms open WhatsApp instead (docs/04, Forms).
    enabled: false as boolean,
    general: 'merhaba@luthier.coffee',
    workshop: 'atolye@luthier.coffee',
    partnerships: 'isbirligi@luthier.coffee',
  },

  hours: {
    workshop: [
      { days: [1, 2, 3, 4, 5], open: '10:00', close: '17:00' },
      { days: [6], open: '12:00', close: '17:00' },
    ],
    // Empty until confirmed. Meanwhile the site asks visitors to call first.
    cafe: [],
  } as Record<Lane, OpeningHours[]>,

  // As registered. `tur` decides which fields the law wants shown (docs/06, B3).
  legal: {
    unvan: '',
    tur: '' as '' | 'esnaf' | 'tacir',
    vergiDairesi: '',
    vergiNo: '',
    mersis: '',
    kep: '',
    kvkkEposta: 'kvkk@luthier.coffee',
  },
} as const;

export const cafeHoursConfirmed = site.hours.cafe.length > 0;

/**
 * Facts the owners have yet to confirm. Dev builds outline them, `npm run teyit` lists them;
 * delete a line once it is confirmed.
 */
export const teyit: Record<string, string> = {
  'hours.cafe':
    'Kahve barının saatleri: Google kaydında yok. site.ts içindeki hours.cafe doldurulana kadar site saat yazmaz, “gelmeden önce ara” der.',
  'hours.workshop': 'Atölye saatleri Gitarabak Google kaydından alındı (18.12.2026).',
  'address.street':
    'Aynı mekân, iki Google kaydı (teyit edildi, 18.12.2026): Luthier · Şht. Kadir Turunç Sk. No:37 ve Gitarabak · Prof. Dr. Yusuf Vardar Sk. No:16/A. Fatura ve künyede hangi adres kullanılacak?',
  whatsapp: '0532 620 10 80 WhatsApp’ta mı? (Gitarabak Google kaydındaki numara.)',
  email:
    'E-posta adresleri henüz yok. Kurulup denenince site.ts içinde email.enabled: true yapın; o zamana kadar formlar WhatsApp’ı açar ve adresler görünmez.',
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

/** The ones to settle before launch, checked by `npm run yayin`. */
export const launchBlockers = [
  'whatsapp',
  'legal.unvan',
  'kvkk.aktarim',
  'foto.izin',
  'hikaye',
  'atolye.hizmetler',
];
