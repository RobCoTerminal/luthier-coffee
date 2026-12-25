/**
 * MTA-STS policy for luthier.coffee (RFC 8461), served at
 * https://mta-sts.luthier.coffee/.well-known/mta-sts.txt
 *
 * Starts in `testing`: senders report TLS problems (to the TLS-RPT address in
 * DNS) but still deliver. Switch MODE to 'enforce' after a few clean weeks of
 * reports, and bump the id in the _mta-sts TXT record every time this changes.
 * Do not use Cloudflare's one-click MTA-STS: it enforces *.mx.cloudflare.net
 * and would refuse Google Workspace mail. See docs/03-domain-dns-email.md.
 */
type Mode = 'testing' | 'enforce' | 'none';
const MODE = 'testing' as Mode;
const MX = ['smtp.google.com'];
const MAX_AGE = MODE === 'enforce' ? 604800 : 86400;

const policy = [
  'version: STSv1',
  `mode: ${MODE}`,
  ...MX.map((m) => `mx: ${m}`),
  `max_age: ${MAX_AGE}`,
  '',
].join('\r\n');

export default {
  fetch(req: Request): Response {
    const { pathname } = new URL(req.url);
    if (pathname !== '/.well-known/mta-sts.txt') return new Response('Not found', { status: 404 });
    return new Response(policy, {
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'max-age=3600' },
    });
  },
} satisfies ExportedHandler;
