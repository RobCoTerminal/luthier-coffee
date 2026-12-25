/**
 * What the owners have yet to confirm: the `teyit` list, draft content and empty legal fields.
 *
 *   npm run teyit    everything that is open; with `-- --strict`, exits 1 while anything is
 *   npm run yayin    only what blocks the launch; exits 1 while anything does
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBlockers, site, teyit } from '../src/data/site.ts';

const root = fileURLToPath(new URL('..', import.meta.url));

function emptyLegalFields() {
  const required = ['unvan', 'tur', 'vergiDairesi', 'vergiNo'];
  if (site.legal.tur === 'tacir') required.push('mersis');
  return required.filter((field) => !site.legal[field]);
}

function sourceFiles() {
  return readdirSync(join(root, 'src'), { recursive: true })
    .filter((path) => /\.(astro|ts|md|ya?ml)$/.test(path))
    .sort()
    .map((path) => ({ path: `src/${path}`, text: readFileSync(join(root, 'src', path), 'utf8') }));
}

/** Finds markTeyit('hours.cafe'), markTeyit(`hours.${lane}`) and 'hours.cafe' in teyit. */
function mentions(text, key) {
  const [group] = key.split('.');
  return [`markTeyit('${key}')`, `markTeyit(\`${group}.\${`, `'${key}' in teyit`].some((usage) =>
    text.includes(usage),
  );
}

/** What still blocks the launch, one line each. */
function openBlockers() {
  const blockers = Object.entries(teyit)
    .filter(([key]) => launchBlockers.includes(key))
    .map(([key, note]) => `${key}: ${note}`);

  const emptyFields = emptyLegalFields();
  if (emptyFields.length && !('legal.unvan' in teyit)) {
    blockers.push(`site.ts → legal içinde boş: ${emptyFields.join(', ')}`);
  }

  const mailEnabled = site.email.enabled;
  const mailBound = /^\s*"send_email"/m.test(readFileSync(join(root, 'wrangler.jsonc'), 'utf8'));
  if (mailEnabled && !mailBound) {
    blockers.push(
      'email.enabled açık ama wrangler.jsonc içindeki send_email satırı kapalı: formlar hata verir.',
    );
  }
  if (mailEnabled && 'email' in teyit) {
    blockers.push(
      'email.enabled açık ama teyit listesinde “email” duruyor: adreslere birer deneme iletisi gönderin, sonra satırı silin.',
    );
  }
  if (!mailEnabled && mailBound) {
    blockers.push(
      'send_email bağlı ama email.enabled hâlâ false: formlar WhatsApp’a gitmeyi sürdürüyor.',
    );
  }
  return blockers;
}

function checkLaunch() {
  const blockers = openBlockers();
  if (blockers.length === 0) {
    const forms = site.email.enabled ? 'e-postayla geliyor' : 'WhatsApp’ta açılıyor';
    console.log(`Yayına hazır. Formlar ${forms}.`);
    return;
  }
  console.log(`YAYINDAN ÖNCE · ${blockers.length} iş kaldı\n`);
  console.log(`• ${blockers.join('\n• ')}\n`);
  console.log(
    'Tamamlanan maddeyi src/data/site.ts içinden silin. Listeyi atlayıp yayınlamak için: npx wrangler deploy',
  );
  process.exitCode = 1;
}

function listOpenItems({ strict }) {
  const files = sourceFiles();
  const items = Object.entries(teyit);

  console.log(`TEYİT · ${items.length} açık madde (★ yayından önce şart)\n`);
  for (const [key, note] of items) {
    const usedIn = files.filter(({ text }) => mentions(text, key)).map(({ path }) => path);
    console.log(`${launchBlockers.includes(key) ? '★' : '•'} ${key}\n  ${note}`);
    if (usedIn.length) console.log(`  → ${usedIn.join(', ')}`);
  }

  const drafts = files.filter(({ text }) => /^taslak:\s*true/m.test(text)).map(({ path }) => path);
  if (drafts.length) console.log(`\nTASLAK içerik (sitede görünmez): \n  ${drafts.join('\n  ')}`);

  const emptyFields = emptyLegalFields();
  if (emptyFields.length) {
    console.log(`\nBoş yasal alanlar (site.ts → legal): ${emptyFields.join(', ')}`);
  }

  if (strict && (items.length || emptyFields.length)) process.exitCode = 1;
}

if (process.argv.includes('--yayin')) checkLaunch();
else listOpenItems({ strict: process.argv.includes('--strict') });
