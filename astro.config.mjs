// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
    responsiveStyles: true,
    layout: 'constrained',
  },
  devToolbar: { enabled: false },
  vite: {
    build: {
      // The CSP blocks fonts inlined as data: URIs, and the Turkish subsets are small enough to be.
      assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
      // Without this, media queries become (width >= 40rem), which older browsers ignore.
      cssTarget: ['chrome90', 'safari15', 'firefox102'],
    },
  },
});
