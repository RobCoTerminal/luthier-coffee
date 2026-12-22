// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static-first: every page is prerendered. Forms post to a small Worker
// (worker/index.ts) that Cloudflare runs in front of the static assets.
export default defineConfig({
  site: 'https://luthier.coffee',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(tesekkurler|hata|404)$/.test(page),
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR' } },
    }),
  ],
  image: {
    // Built once with sharp; output is AVIF/WebP with JPEG fallback.
    responsiveStyles: true,
    layout: 'constrained',
  },
  devToolbar: { enabled: false },
  // Never inline fonts as data: URIs. The CSP says font-src 'self', so the
  // three small Turkish subsets (2–4 KB, under Vite's 4 KB default) would be
  // blocked and Ğ ğ İ Ş ş would fall back to a system font.
  vite: {
    build: {
      assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
      // Written for phones a few years old. Without this the build shortens
      // media queries to (width >= 40rem), which Safari before 16.4 and Chrome
      // before 104 skip, and the page falls back to one squeezed layout.
      cssTarget: ['chrome90', 'safari15', 'firefox102'],
    },
  },
});
