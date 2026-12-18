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
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const siteTs = readFileSync(join(root, 'src/data/site.ts'), 'utf8');

// teyit block: 'key': 'text',   or   key: 'text',
const block = siteTs.match(/export const teyit[^{]*\{([\s\S]*?)\n\};/)?.[1] ?? '';
const items = [...block.matchAll(/^\s*'?([\w.]+)'?\s*:\s*'((?:[^'\\]|\\.)*)'/gm)].map((m) => ({ key: m[1], text: m[2] }));

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk(join(root, 'src')).filter((f) => /\.(astro|ts|md|ya?ml)$/.test(f));
const texts = Object.fromEntries(files.map((f) => [f, readFileSync(f, 'utf8')]));

const usedIn = (key) => files.filter((f) => {
  const s = texts[f];
  return s.includes(`t('${key}')`) || s.includes(`data-teyit="${key}"`) || s.includes(`teyit['${key}']`);
}).map((f) => relative(root, f));

const drafts = files.filter((f) => /^taslak:\s*true/m.test(texts[f])).map((f) => relative(root, f));
const legal = siteTs.match(/legal:\s*\{([\s\S]*?)\}/)?.[1] ?? '';
const val = (k) => legal.match(new RegExp(`\\b${k}:\\s*'([^']*)'`))?.[1] ?? '';
const required = ['unvan', 'tur', 'vergiDairesi', 'vergiNo', ...(val('tur') === 'tacir' ? ['mersis'] : [])];
const emptyLegal = required.filter((k) => !val(k));

const out = [];
out.push(`TEYİT · ${items.length} açık madde\n`);
for (const { key, text } of items) {
  const where = usedIn(key);
  out.push(`• ${key}\n  ${text.replace(/\\'/g, "'")}${where.length ? `\n  → ${where.join(', ')}` : ''}`);
}
if (drafts.length) out.push(`\nTASLAK içerik (sitede görünmez): \n  ${drafts.join('\n  ')}`);
if (emptyLegal.length) out.push(`\nBoş yasal alanlar (site.ts → legal): ${emptyLegal.join(', ')}`);
console.log(out.join('\n'));

if (process.argv.includes('--strict') && (items.length || emptyLegal.length)) process.exit(1);
