/** The path as served: Astro builds "/atolye.html", Cloudflare serves "/atolye". */
export const pagePath = (url: URL) =>
  url.pathname.replace(/(?:\/index)?\.html$/, '').replace(/\/$/, '') || '/';
