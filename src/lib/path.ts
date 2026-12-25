/**
 * The public path of the page being built. With `build.format: 'file'`,
 * Astro.url.pathname is '/atolye.html' or '/index.html' at build time, while
 * the site serves '/atolye' and '/' (html_handling: drop-trailing-slash).
 * Canonical URLs, og:url and aria-current all need the served form.
 */
export const pagePath = (url: URL) =>
  url.pathname.replace(/(?:\/index)?\.html$/, '').replace(/\/$/, '') || '/';
