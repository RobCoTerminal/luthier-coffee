/**
 * Turkish formatting helpers.
 *
 * Suffixes on numbers follow how the number is read aloud, not how it is
 * written: 17.00 is read "on yedi", so "17.00'ye kadar"; 10.00 is "on", so
 * "10.00'a kadar"; 13.00 is "on üç", so "13.00'te". The apostrophe is the
 * TDK rule for suffixes on numerals.
 */

type Forms = { dat: string; loc: string; abl: string };

// Last spoken word -> dative / locative / ablative endings.
const WORD: Record<string, Forms> = {
  bir:   { dat: 'e',  loc: 'de', abl: 'den' },
  iki:   { dat: 'ye', loc: 'de', abl: 'den' },
  üç:    { dat: 'e',  loc: 'te', abl: 'ten' },
  dört:  { dat: 'e',  loc: 'te', abl: 'ten' },
  beş:   { dat: 'e',  loc: 'te', abl: 'ten' },
  altı:  { dat: 'ya', loc: 'da', abl: 'dan' },
  yedi:  { dat: 'ye', loc: 'de', abl: 'den' },
  sekiz: { dat: 'e',  loc: 'de', abl: 'den' },
  dokuz: { dat: 'a',  loc: 'da', abl: 'dan' },
  on:    { dat: 'a',  loc: 'da', abl: 'dan' },
  yirmi: { dat: 'ye', loc: 'de', abl: 'den' },
  otuz:  { dat: 'a',  loc: 'da', abl: 'dan' },
  kırk:  { dat: 'a',  loc: 'ta', abl: 'tan' },
  elli:  { dat: 'ye', loc: 'de', abl: 'den' },
};
const UNITS = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const TENS = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli'];

/** The last word you say when reading n (1–59) aloud. */
function lastWord(n: number): string {
  const u = n % 10, t = Math.floor(n / 10) % 10;
  return u ? UNITS[u] : TENS[t];
}

export type Case = 'dat' | 'loc' | 'abl';

/** "17:00" -> "17.00'ye" (dat), "17.00'de" (loc), "17.00'den" (abl). */
export function timeWith(hhmm: string, kase: Case): string {
  const [h, m] = hhmm.split(':').map(Number);
  const word = m ? lastWord(m) : h === 0 ? 'on' /* 00.00 rarely shown */ : lastWord(h);
  return `${hhmm.replace(':', '.')}’${WORD[word][kase]}`;
}

/** Thousands with a dot, as Turkish writes them: 1.250 */
export const sayi = (n: number) => new Intl.NumberFormat('tr-TR').format(n);

/** Prices: "₺150" reads well on a menu; "150 TL" in running text. */
export const fiyat = (n: number) => `₺${sayi(n)}`;
export const fiyatTL = (n: number) => `${sayi(n)} TL`;

/** Turkish-aware upper/lower case for strings built in JS (i -> İ, ı -> I). */
export const buyuk = (s: string) => s.toLocaleUpperCase('tr-TR');
export const kucuk = (s: string) => s.toLocaleLowerCase('tr-TR');
