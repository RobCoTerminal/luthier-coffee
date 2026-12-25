#!/usr/bin/env node
/**
 * npm run teyit — everything on the site that still needs the owners' word.
 *
 * Reads the `teyit` list in src/data/site.ts, finds where each key is used,
 * lists draft (taslak) content and empty legal fields. Plain text, no deps.
 * Exit code is 0 either way: this is a to-do list, not a gate. Pass --strict
 * to make it exit 1 while anything is open (useful before launch). Only the
 * legal fields the künye needs count: unvan, tur, vergi dairesi and no, plus
 * MERSİS for a tacir. KEP is due only once the site takes orders (docs/06 B1).
 *
 * npm run yayin — only what has to be settled before the site goes public
 * (`yayindanOnce` in site.ts, the legal fields, and whether the mail switch and
 * the Worker's mail binding agree). Exits 1 while something is open; `npm run
 * deploy` runs it first.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const siteTs = readFileSync(join(root, 'src/data/site.ts'), 'utf8');

// teyit block: 'key': 'text',   or   key: 'text',
const block = siteTs.match(/export const teyit[^{]*\{([\s\S]*?)\n\};/)?.[1] ?? '';
const items = [...block.matchAll(/^\s*'?([\w.]+)'?\s*:\s*'((?:[^'\\]|\\.)*)'/gm)].map((m) => ({
  key: m[1],
  text: m[2],
}));

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const files = walk(join(root, 'src')).filter((f) => /\.(astro|ts|md|ya?ml)$/.test(f));
const texts = Object.fromEntries(files.map((f) => [f, readFileSync(f, 'utf8')]));

const usedIn = (key) =>
  files
    .filter((f) => {
      const s = texts[f];
      return (
        s.includes(`t('${key}')`) ||
        s.includes(`data-teyit="${key}"`) ||
        s.includes(`teyit['${key}']`)
      );
    })
    .map((f) => relative(root, f));

const drafts = files.filter((f) => /^taslak:\s*true/m.test(texts[f])).map((f) => relative(root, f));
const legal = siteTs.match(/legal:\s*\{([\s\S]*?)\}/)?.[1] ?? '';
const val = (k) => legal.match(new RegExp(`\\b${k}:\\s*'([^']*)'`))?.[1] ?? '';
const required = [
  'unvan',
  'tur',
  'vergiDairesi',
  'vergiNo',
  ...(val('tur') === 'tacir' ? ['mersis'] : []),
];
const emptyLegal = required.filter((k) => !val(k));

const liste = [
  ...(siteTs.match(/export const yayindanOnce = \[([^\]]*)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g),
].map((m) => m[1]);
const posta = /^\s*hazir:\s*true/m.test(siteTs);
const wrangler = readFileSync(join(root, 'wrangler.jsonc'), 'utf8');
const mailer = /^\s*"send_email"/m.test(wrangler);

if (process.argv.includes('--yayin')) {
  const kalan = items
    .filter((x) => liste.includes(x.key))
    .map((x) => `${x.key}: ${x.text.replace(/\\'/g, "'")}`);
  if (emptyLegal.length && !items.some((x) => x.key === 'legal.unvan'))
    kalan.push(`site.ts → legal içinde boş: ${emptyLegal.join(', ')}`);
  if (posta && !mailer)
    kalan.push(
      'email.hazir açık ama wrangler.jsonc içindeki send_email satırı kapalı: formlar hata verir.',
    );
  if (posta && items.some((x) => x.key === 'email'))
    kalan.push(
      'email.hazir açık ama teyit listesinde “email” duruyor: adreslere birer deneme iletisi gönderin, sonra satırı silin.',
    );
  if (!posta && mailer)
    kalan.push(
      'send_email bağlı ama email.hazir hâlâ false: formlar WhatsApp’a gitmeyi sürdürüyor.',
    );
  if (kalan.length) {
    console.log(
      `YAYINDAN ÖNCE · ${kalan.length} iş kaldı\n\n• ${kalan.join('\n• ')}\n\nTamamlanan maddeyi src/data/site.ts içinden silin. Listeyi atlayıp yayınlamak için: npx wrangler deploy`,
    );
    process.exit(1);
  }
  console.log(`Yayına hazır. Formlar ${posta ? 'e-postayla geliyor' : 'WhatsApp’ta açılıyor'}.`);
  process.exit(0);
}

const out = [];
out.push(`TEYİT · ${items.length} açık madde (★ yayından önce şart)\n`);
for (const { key, text } of items) {
  const where = usedIn(key);
  out.push(
    `${liste.includes(key) ? '★' : '•'} ${key}\n  ${text.replace(/\\'/g, "'")}${where.length ? `\n  → ${where.join(', ')}` : ''}`,
  );
}
if (drafts.length) out.push(`\nTASLAK içerik (sitede görünmez): \n  ${drafts.join('\n  ')}`);
if (emptyLegal.length) out.push(`\nBoş yasal alanlar (site.ts → legal): ${emptyLegal.join(', ')}`);
console.log(out.join('\n'));

if (process.argv.includes('--strict') && (items.length || emptyLegal.length)) process.exit(1);
