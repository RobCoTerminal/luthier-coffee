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
      filter: (page) => !/\/(tesekkurler|404)$/.test(page),
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR' } },
    }),
  ],
  image: {
    // Built once with sharp; output is AVIF/WebP with JPEG fallback.
    responsiveStyles: true,
    layout: 'constrained',
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});
