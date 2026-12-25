type Case = 'dative' | 'locative';

const ONES = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
const TENS = ['sıfır', 'on', 'yirmi', 'otuz', 'kırk', 'elli'];

const SUFFIXES: Record<string, Record<Case, string>> = {
  sıfır: { dative: 'a', locative: 'da' },
  bir: { dative: 'e', locative: 'de' },
  iki: { dative: 'ye', locative: 'de' },
  üç: { dative: 'e', locative: 'te' },
  dört: { dative: 'e', locative: 'te' },
  beş: { dative: 'e', locative: 'te' },
  altı: { dative: 'ya', locative: 'da' },
  yedi: { dative: 'ye', locative: 'de' },
  sekiz: { dative: 'e', locative: 'de' },
  dokuz: { dative: 'a', locative: 'da' },
  on: { dative: 'a', locative: 'da' },
  yirmi: { dative: 'ye', locative: 'de' },
  otuz: { dative: 'a', locative: 'da' },
  kırk: { dative: 'a', locative: 'ta' },
  elli: { dative: 'ye', locative: 'de' },
};

const lastSpokenWord = (n: number) => (n % 10 ? ONES[n % 10] : TENS[n / 10]);

/** "17:00" → "17.00", the TDK form. */
export const formatTime = (time: string) => time.replace(':', '.');

/** "17:00" → "17.00’ye" or "17.00’de": the suffix follows how the time is read aloud. */
export function inflectTime(time: string, grammaticalCase: Case) {
  const [hours, minutes] = time.split(':').map(Number);
  const suffix = SUFFIXES[lastSpokenWord(minutes || hours)][grammaticalCase];
  return `${formatTime(time)}’${suffix}`;
}

const formatNumber = (n: number) => new Intl.NumberFormat('tr-TR').format(n);

/** For menus and cards. */
export const price = (n: number) => `₺${formatNumber(n)}`;

/** For running text, where a suffix attaches to "TL". */
export const priceTL = (n: number) => `${formatNumber(n)} TL`;
