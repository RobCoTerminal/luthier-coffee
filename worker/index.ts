/**
 * Luthier · edge worker
 *
 * Static pages are served straight from Workers Static Assets. This worker
 * only runs for /api/* (see wrangler.jsonc `run_worker_first`). It takes the
 * contact, repair-intake and collaboration forms, filters bots without any
 * third-party script (honeypot + minimum fill time + size limits), and emails
 * the submission to the right inbox through Cloudflare Email Service's
 * `send_email` binding. On the Workers Free plan that binding can only deliver
 * to verified destination addresses, which here are the business's own
 * inboxes. Nothing is stored and nothing is tracked.
 *
 * The sender is a subdomain (bildirim.luthier.coffee) onboarded to Email
 * Service, so its automatic DMARC record never touches the apex, where
 * Google Workspace sends the business's real mail. See docs/03.
 */

export interface Env {
  ASSETS: Fetcher;
  MAILER?: SendEmail;            // Email Service binding (configure in wrangler.jsonc)
  MAIL_FROM: string;             // e.g. form@bildirim.luthier.coffee (onboarded sending subdomain)
  MAIL_TO_GENEL: string;         // verified destination addresses
  MAIL_TO_ATOLYE: string;
  MAIL_TO_ISBIRLIGI: string;
}

type Konu = 'genel' | 'atolye' | 'isbirligi';
const KONU_AD: Record<Konu, string> = { genel: 'Genel mesaj', atolye: 'Atölye ön kaydı', isbirligi: 'İş birliği' };
const FIELDS: Record<string, { label: string; max: number; required?: boolean }> = {
  ad: { label: 'Ad', max: 80, required: true },
  iletisim: { label: 'İletişim', max: 120, required: true },
  enstruman: { label: 'Enstrüman', max: 40 },
  model: { label: 'Marka / model', max: 120 },
  marka: { label: 'Marka / kurum', max: 120 },
  mesaj: { label: 'Mesaj', max: 4000, required: true },
};
const MIN_FILL_MS = 2500;

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === '/api/form') return handleForm(req, env);
    if (url.pathname.startsWith('/api/')) return json({ error: 'Bulunamadı' }, 404);
    return env.ASSETS.fetch(req);
  },
} satisfies ExportedHandler<Env>;

async function handleForm(req: Request, env: Env): Promise<Response> {
  const wantsJson = (req.headers.get('accept') || '').includes('application/json');
  const fail = (msg: string, status = 400) => (wantsJson ? json({ error: msg }, status) : redirect('/iletisim?hata=1'));
  if (req.method !== 'POST') return json({ error: 'Yalnızca POST' }, 405);

  const len = Number(req.headers.get('content-length') || 0);
  if (len > 20_000) return fail('Mesaj çok uzun', 413);

  let form: FormData;
  try { form = await req.formData(); } catch { return fail('Form okunamadı'); }

  // Bots: honeypot filled or form sent faster than a person could type.
  const started = Number(form.get('t') || 0);
  if (String(form.get('web') || '') !== '' || (started && Date.now() - started < MIN_FILL_MS)) {
    return wantsJson ? json({ ok: true }) : redirect('/tesekkurler'); // look successful, send nothing
  }
  if (form.get('kvkk') !== 'evet') return fail('Aydınlatma metnini okuduğunu işaretlemelisin'); // an acknowledgement, not consent (KVKK Kurul 2026/347)

  const konu = (['genel', 'atolye', 'isbirligi'].includes(String(form.get('konu'))) ? form.get('konu') : 'genel') as Konu;
  const data: Record<string, string> = {};
  for (const [key, f] of Object.entries(FIELDS)) {
    const v = clean(String(form.get(key) ?? ''), f.max);
    if (f.required && !v) return fail(`${f.label} gerekli`);
    if (v) data[key] = v;
  }
  if (konu === 'isbirligi' && !data.marka) return fail('Marka / kurum gerekli');

  const to = konu === 'atolye' ? env.MAIL_TO_ATOLYE : konu === 'isbirligi' ? env.MAIL_TO_ISBIRLIGI : env.MAIL_TO_GENEL;
  if (!env.MAILER || !env.MAIL_FROM || !to) {
    console.error('form: mail binding or addresses not configured');
    return fail('Form şu an çalışmıyor', 503);
  }

  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.iletisim) ? data.iletisim : undefined;
  const lines = Object.entries(FIELDS).filter(([k]) => data[k]).map(([k, f]) => `${f.label}: ${data[k]}`);
  const body = [`${KONU_AD[konu]} · luthier.coffee`, '', ...lines, '', `Gönderim: ${istanbulNow()}`].join('\n');
  const subject = `${KONU_AD[konu]}: ${data.ad}${data.marka ? ` (${data.marka})` : ''}`;

  try {
    await env.MAILER.send({
      from: { name: 'Luthier web', email: env.MAIL_FROM },
      to,
      ...(replyTo ? { replyTo } : {}),
      subject: subject.replace(/[\r\n]/g, ' '),
      text: body,
    });
  } catch (err) {
    console.error('form: send failed', err);
    return fail('Gönderilemedi', 502);
  }
  return wantsJson ? json({ ok: true }) : redirect('/tesekkurler');
}

/** 18.12.2026 17.20, Istanbul time, TDK style (dot between hour and minute). */
function istanbulNow() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).map((x) => [x.type, x.value]),
  );
  return `${p.day}.${p.month}.${p.year} ${p.hour}.${p.minute}`;
}

/** Strip control characters (header-injection safe), trim, cap length. */
function clean(s: string, max: number) {
  return s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/\r\n?/g, '\n').trim().slice(0, max);
}

const json = (obj: unknown, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const redirect = (to: string) => new Response(null, { status: 303, headers: { location: to } });
