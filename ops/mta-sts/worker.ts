/**
 * Serves https://mta-sts.luthier.coffee/.well-known/mta-sts.txt (RFC 8461).
 * Bump the id in the _mta-sts TXT record with every policy change (docs/03-domain-dns-email.md).
 */
type Mode = 'testing' | 'enforce' | 'none';

// Senders only report TLS problems while testing; 'enforce' after a few clean weeks of reports.
const MODE = 'testing' as Mode;
const MX_HOST = 'smtp.google.com';
const MAX_AGE = MODE === 'enforce' ? 604_800 : 86_400;

const policy = [
  'version: STSv1',
  `mode: ${MODE}`,
  `mx: ${MX_HOST}`,
  `max_age: ${MAX_AGE}`,
  '',
].join('\r\n');

export default {
  fetch(request: Request): Response {
    const { pathname } = new URL(request.url);
    if (pathname !== '/.well-known/mta-sts.txt') return new Response('Not found', { status: 404 });
    return new Response(policy, {
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'max-age=3600' },
    });
  },
} satisfies ExportedHandler;
