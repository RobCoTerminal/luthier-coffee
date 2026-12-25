/**
 * Builds the test site: the same pages with relative addresses, so they work on any host and path.
 *
 *   npm run onizleme                  build into dist-preview and check every link
 *   npm run onizleme -- --gonder      then replace what is online (the gh-pages branch)
 */
import { execFileSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PREVIEW_URL = process.env.PREVIEW_URL || 'https://robcoterminal.github.io/luthier-coffee';
const DIST = 'dist-preview';

const run = (command, args, options) =>
  execFileSync(command, args, { stdio: 'inherit', ...options });
const capture = (command, args) => execFileSync(command, args, { encoding: 'utf8' }).trim();
const read = (file) => readFileSync(join(DIST, file), 'utf8');
const write = (file, text) => writeFileSync(join(DIST, file), text);
const exists = (file) => existsSync(join(DIST, file));
const pages = () => readdirSync(DIST).filter((file) => file.endsWith('.html'));

function build() {
  rmSync(DIST, { recursive: true, force: true });
  run('npm', ['run', 'build', '--', '--outDir', DIST], { env: { ...process.env, PREVIEW_URL } });
}

/** Legal drafts, the form's answer pages, and files for Cloudflare and search engines. */
function removeUnpublished() {
  const unpublished = [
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
    ...readdirSync(DIST).filter((file) => file.startsWith('sitemap')),
  ];
  for (const file of unpublished) rmSync(join(DIST, file), { recursive: true, force: true });
  write('.nojekyll', ''); // without it GitHub Pages skips _astro/
}

/** The 404 page is served at any depth, so its addresses start at the site's root. */
function baseOf(page) {
  if (page !== '404.html') return './';
  return `${new URL(PREVIEW_URL).pathname.replace(/\/$/, '')}/`;
}

/** "/atolye#form" → "./atolye.html#form" */
function rebase(address, base) {
  const [, path, suffix] = address.match(/^\/([^?#]*)(.*)$/);
  if (path === '') return `${base}index.html${suffix}`;
  return `${base}${exists(`${path}.html`) ? `${path}.html` : path}${suffix}`;
}

function rebasePage(page) {
  const base = baseOf(page);
  const rebaseSrcset = (srcset) =>
    srcset
      .split(',')
      .map((candidate) => candidate.trim().replace(/^\/\S+/, (address) => rebase(address, base)))
      .join(', ');

  const html = read(page)
    .replace(
      / (href|src|poster)="(\/(?!\/)[^"]*)"/g,
      (_, attribute, address) => ` ${attribute}="${rebase(address, base)}"`,
    )
    .replace(/ srcset="([^"]*)"/g, (_, srcset) => ` srcset="${rebaseSrcset(srcset)}"`)
    .replace(/ action="\/[^"]*"/g, '');
  write(page, html);
}

function rebaseStyles() {
  for (const file of readdirSync(join(DIST, '_astro'))) {
    if (!file.endsWith('.css')) continue;
    const path = join('_astro', file);
    write(path, read(path).replace(/url\((["']?)\/_astro\//g, 'url($1./'));
  }
}

function findBrokenLinks(page) {
  const base = baseOf(page);
  const html = read(page);
  const broken = [];

  for (const [, address] of html.matchAll(/ (?:href|src|poster)="([^"]+)"/g)) {
    if (/^(https?:|tel:|mailto:|data:)/.test(address)) continue;
    const [path, hash] = address.replace(base, '').split('#');
    const target = path || page;
    if (!exists(target)) {
      broken.push(`${page} → ${address}`);
    } else if (hash && !read(target).includes(`id="${hash}"`)) {
      broken.push(`${page} → ${address} (no such place on the page)`);
    }
  }
  for (const [, srcset] of html.matchAll(/ srcset="([^"]*)"/g)) {
    for (const candidate of srcset.split(', ')) {
      const [address] = candidate.split(' ');
      if (!exists(address.replace(base, ''))) broken.push(`${page} → ${candidate}`);
    }
  }
  if (page !== '404.html' && /(?:href|src|url\()=?["'(]?\/(?!\/)/.test(html)) {
    broken.push(`${page}: an absolute address is left`);
  }
  return broken;
}

/** Force-pushes one commit from a temporary repository, so no older version stays reachable. */
function publish() {
  const remote = capture('git', ['remote', 'get-url', 'origin']);
  const identity = ['user.name', 'user.email'].flatMap((key) => [
    '-c',
    `${key}=${capture('git', ['config', key])}`,
  ]);
  // Inherited from a git hook, these would point the commit at this repository.
  const { GIT_DIR, GIT_WORK_TREE, GIT_INDEX_FILE, ...env } = process.env;

  const directory = mkdtempSync(join(tmpdir(), 'luthier-preview-'));
  const git = (...args) => run('git', [...identity, ...args], { cwd: directory, env });
  try {
    cpSync(DIST, directory, { recursive: true });
    git('init', '-q', '-b', 'gh-pages');
    git('add', '-A');
    git('commit', '-q', '-m', 'Test site');
    git('push', '--force', remote, 'gh-pages');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
  console.log(`Sent. In a minute or two: ${PREVIEW_URL}/`);
}

build();
removeUnpublished();
pages().forEach(rebasePage);
rebaseStyles();

const broken = pages().flatMap(findBrokenLinks);
if (broken.length) {
  console.error(`\nBroken links:\n${broken.join('\n')}`);
  process.exit(1);
}
console.log(`\n${DIST}: ${pages().length} pages, every link checked.`);

if (process.argv.includes('--gonder')) publish();
