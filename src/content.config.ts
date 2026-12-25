import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const markdown = (folder: string) => glob({ pattern: '**/*.md', base: `./src/content/${folder}` });

/** Turkish lira, VAT included. */
const priceField = z.number().int().positive().optional();

/** Must be on the page before coffee is sold online (docs/06, B13). */
const coffeeLabel = {
  gramaj: z.number().int().positive().optional(), // net grams
  kayitNo: z.string().optional(), // food registration number of the roaster or packer
  sorumlu: z.string().optional(), // the business it is sold under
};

const hizmetler = defineCollection({
  loader: markdown('hizmetler'),
  schema: z.object({
    baslik: z.string(),
    ozet: z.string(),
    sira: z.number(),
    kapsam: z.array(z.string()).min(1),
    sure: z.string().optional(), // "Aynı gün", "2–5 gün"
    baslangicFiyati: priceField,
    olcu: z.string().optional(),
    taslak: z.boolean().default(false),
  }),
});

const menu = defineCollection({
  loader: file('./src/content/menu/menu.yaml'),
  schema: z.object({
    baslik: z.string(),
    sira: z.number(),
    not: z.string().optional(),
    kalemler: z.array(
      z.object({
        ad: z.string(),
        aciklama: z.string().optional(),
        fiyat: priceField,
      }),
    ),
  }),
});

const cekirdekler = defineCollection({
  loader: markdown('cekirdekler'),
  schema: z.object({
    ad: z.string(),
    kavurucu: z.string(),
    koken: z.string().optional(),
    islem: z.string().optional(), // yıkanmış, natürel, honey
    kavrum: z.enum(['açık', 'orta', 'koyu']).optional(),
    notlar: z.array(z.string()).default([]),
    kullanim: z.array(z.enum(['espresso', 'filtre', 'türk kahvesi'])).default([]),
    satista: z.boolean().default(false), // sold by the bag
    fiyat: priceField,
    ...coffeeLabel,
    taslak: z.boolean().default(false),
  }),
});

const urunler = defineCollection({
  loader: markdown('urunler'),
  schema: ({ image }) =>
    z.object({
      ad: z.string(),
      durum: z.enum(['yakında', 'stokta', 'tükendi']).default('yakında'),
      ozet: z.string(),
      fiyat: priceField,
      gorsel: image().optional(),
      gorselAlt: z.string().optional(),
      ...coffeeLabel,
      satinAl: z.url().optional(), // checkout link
      sira: z.number().default(99),
      taslak: z.boolean().default(false),
    }),
});

export const collections = { hizmetler, menu, cekirdekler, urunler };
