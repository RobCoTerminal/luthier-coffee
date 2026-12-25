/**
 * Builds the test site: the same pages, for looking at before luthier.coffee
 * exists. Every address inside it is relative, so it runs from any host and
 * any folder.
 *
 *   npm run onizleme            build into ./dist-onizleme
 *   npm run onizleme -- --gonder  build, then put it online (branch gh-pages)
 *
 * The branch holds one commit at a time, so nothing old stays reachable from
 * it. To take the test site down, delete the branch.
 */
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
  cpSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ADRES = process.env.ONIZLEME || 'https://robcoterminal.github.io/luthier-coffee';
const DIST = 'dist-onizleme';
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: 'inherit', ...opts });

rmSync(DIST, { recursive: true, force: true });
run('node', ['scripts/build-zemin.mjs']);
run('npx', ['astro', 'build', '--outDir', DIST], { env: { ...process.env, ONIZLEME: ADRES } });

// Not for a test site: legal drafts, the form's answer pages, Cloudflare's files, search engine files.
for (const f of [
  'kvkk.html',
  'cerezler.html',
  'hata.html',
  'tesekkurler.html',
  '_headers',
  '_redirects',
  'robots.txt',
  'site.webmanifest',
  'icon-192.png',
  'icon-512.png',
  '.well-known',
  ...readdirSync(DIST).filter((f) => f.startsWith('sitemap')),
])
  rmSync(join(DIST, f), { recursive: true, force: true });
writeFileSync(join(DIST, '.nojekyll'), ''); // GitHub Pages skips folders that start with _ without this

// — absolute addresses become relative —
const [, kok] = ADRES.match(/^https?:\/\/[^/]+(.*?)\/?$/);
const sayfalar = readdirSync(DIST).filter((f) => f.endsWith('.html'));
const cevir = (yol, taban) => {
  const [, ad, ek = ''] = yol.match(/^\/([^?#]*)(.*)$/);
  return (
    taban +
    (ad === '' ? 'index.html' : existsSync(join(DIST, `${ad}.html`)) ? `${ad}.html` : ad) +
    ek
  );
};
const kirik = [];
for (const sayfa of sayfalar) {
  const taban = sayfa === '404.html' ? `${kok}/` : './'; // the 404 page is shown at any depth
  const html = readFileSync(join(DIST, sayfa), 'utf8')
    .replace(/ (href|src|poster)="(\/(?!\/)[^"]*)"/g, (_, a, yol) => ` ${a}="${cevir(yol, taban)}"`)
    .replace(
      / srcset="([^"]*)"/g,
      (_, liste) =>
        ` srcset="${liste
          .split(',')
          .map((p) => p.trim().replace(/^\/\S+/, (yol) => cevir(yol, taban)))
          .join(', ')}"`,
    )
    .replace(/ action="\/[^"]*"/g, '');
  writeFileSync(join(DIST, sayfa), html);
  for (const [, , yol] of html.matchAll(/ (href|src|poster)="([^"]+)"/g)) {
    if (/^(https?:|tel:|mailto:|data:)/.test(yol)) continue;
    const [dosya, hash] = yol.replace(taban, '').split('#');
    const hedef = dosya || sayfa;
    if (!existsSync(join(DIST, hedef))) kirik.push(`${sayfa} → ${yol}`);
    else if (hash && !readFileSync(join(DIST, hedef), 'utf8').includes(`id="${hash}"`))
      kirik.push(`${sayfa} → ${yol} (no such place on the page)`);
  }
  for (const [, liste] of html.matchAll(/ srcset="([^"]*)"/g))
    for (const p of liste.split(', '))
      if (!existsSync(join(DIST, p.split(' ')[0].replace(taban, ''))))
        kirik.push(`${sayfa} → ${p}`);
  if (/(?:href|src|url\()=?["'(]?\/(?!\/)/.test(html.replaceAll(taban, '')) && sayfa !== '404.html')
    kirik.push(`${sayfa}: an absolute address is left`);
}
for (const f of readdirSync(join(DIST, '_astro')).filter((f) => f.endsWith('.css'))) {
  const p = join(DIST, '_astro', f);
  writeFileSync(p, readFileSync(p, 'utf8').replace(/url\((["']?)\/_astro\//g, 'url($1./'));
}
if (kirik.length) {
  console.error(`\nBroken links:\n${kirik.join('\n')}`);
  process.exit(1);
}
console.log(`\n${DIST}: ${sayfalar.length} pages, every link checked.`);

if (process.argv.includes('--gonder')) {
  const uzak = execFileSync('git', ['remote', 'get-url', 'origin'], { encoding: 'utf8' }).trim();
  const kim = (alan) => execFileSync('git', ['config', alan], { encoding: 'utf8' }).trim();
  const ben = ['-c', `user.name=${kim('user.name')}`, '-c', `user.email=${kim('user.email')}`];
  // Without GIT_DIR and the like, so that it can never commit to this repository.
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([k]) => !/^GIT_(DIR|WORK_TREE|INDEX_FILE)$/.test(k)),
  );
  const dir = mkdtempSync(join(tmpdir(), 'onizleme-'));
  try {
    cpSync(DIST, dir, { recursive: true });
    const git = (...a) => run('git', [...ben, ...a], { cwd: dir, env });
    git('init', '-q', '-b', 'gh-pages');
    git('add', '-A');
    git('commit', '-q', '-m', 'Test site');
    git('push', '--force', uzak, 'gh-pages');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log(`Sent. In a minute or two: ${ADRES}/`);
}
