import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Atölye hizmetleri: one Markdown file per service group. */
const hizmetler = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/hizmetler' }),
  schema: z.object({
    baslik: z.string(),
    ozet: z.string(),
    sira: z.number(),
    kapsam: z.array(z.string()).min(1),          // what the job includes
    sure: z.string().optional(),                  // e.g. "Aynı gün", "2–5 gün"
    baslangicFiyati: z.number().int().positive().optional(), // TL, KDV dahil
    olcu: z.string().optional(),                  // spec line shown in mono
    taslak: z.boolean().default(false),
  }),
});

/** Kahve menüsü: one YAML file with groups and items. */
const menu = defineCollection({
  loader: file('./src/content/menu/menu.yaml'),
  schema: z.object({
    baslik: z.string(),
    sira: z.number(),
    not: z.string().optional(),
    kalemler: z.array(z.object({
      ad: z.string(),
      aciklama: z.string().optional(),
      fiyat: z.number().int().positive().optional(), // TL, KDV dahil
      etiket: z.array(z.string()).default([]),
    })),
  }),
});

/** Çekirdekler: what is on the grinder and on the shelf. */
const cekirdekler = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cekirdekler' }),
  schema: z.object({
    ad: z.string(),
    kavurucu: z.string(),
    koken: z.string().optional(),
    islem: z.string().optional(),               // yıkanmış, natürel, honey
    kavrum: z.enum(['açık', 'orta', 'koyu']).optional(),
    notlar: z.array(z.string()).default([]),    // tadım notları
    kullanim: z.array(z.enum(['espresso', 'filtre', 'türk kahvesi'])).default([]),
    satista: z.boolean().default(false),        // sold by the bag (later)
    fiyat: z.number().int().positive().optional(),
    gramaj: z.number().int().positive().optional(),
    // Needed on the page before beans are sold online (TGK Etiketleme m.12, m.17; docs/06 B13):
    kayitNo: z.string().optional(),            // roaster's / packer's food registration number
    sorumlu: z.string().optional(),            // operator the bag is sold under, if not the roaster
    taslak: z.boolean().default(false),
  }),
});

/** Ürünler: beans by the bag, straps, merch. Status drives the shop page. */
const urunler = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/urunler' }),
  schema: ({ image }) => z.object({
    ad: z.string(),
    tur: z.enum(['kahve', 'kayış', 'giyim', 'aksesuar']),
    durum: z.enum(['yakında', 'stokta', 'tükendi']).default('yakında'),
    ozet: z.string(),
    fiyat: z.number().int().positive().optional(),
    gorsel: image().optional(),
    gorselAlt: z.string().optional(),
    // Coffee bags: shown on the card before a bag can be ordered (TGK Etiketleme m.12, m.17; docs/06 B13).
    gramaj: z.number().int().positive().optional(), // net g
    kayitNo: z.string().optional(),                 // roaster's / packer's food registration number
    sorumlu: z.string().optional(),                 // operator the bag is sold under
    satinAl: z.url().optional(),                // external checkout link, when a shop exists
    sira: z.number().default(99),
    taslak: z.boolean().default(false),
  }),
});

export const collections = { hizmetler, menu, cekirdekler, urunler };
