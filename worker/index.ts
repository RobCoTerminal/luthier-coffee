/** Emails the site's forms, POSTed to /api/form, to the right inbox. Submissions are never stored. */

export interface Env {
  ASSETS: Fetcher;
  MAILER?: SendEmail;
  MAIL_FROM: string;
  MAIL_TO_GENERAL: string;
  MAIL_TO_WORKSHOP: string;
  MAIL_TO_PARTNERSHIPS: string;
}

type Topic = 'general' | 'workshop' | 'partnership';
type Inbox = 'MAIL_TO_GENERAL' | 'MAIL_TO_WORKSHOP' | 'MAIL_TO_PARTNERSHIPS';
type Submission = { topic: Topic; values: Record<string, string> };

const TOPICS: Record<Topic, { title: string; inbox: Inbox }> = {
  general: { title: 'Genel mesaj', inbox: 'MAIL_TO_GENERAL' },
  workshop: { title: 'Atölye ön kaydı', inbox: 'MAIL_TO_WORKSHOP' },
  partnership: { title: 'İş birliği', inbox: 'MAIL_TO_PARTNERSHIPS' },
};

/** In the order they appear in the mail; names match src/components/ContactForm.astro. */
const FIELDS: { name: string; label: string; max: number; required?: boolean }[] = [
  { name: 'name', label: 'Ad', max: 80, required: true },
  { name: 'contact', label: 'İletişim', max: 120, required: true },
  { name: 'job', label: 'İş', max: 80 },
  { name: 'instrument', label: 'Enstrüman', max: 40 },
  { name: 'model', label: 'Marka / model', max: 120 },
  { name: 'brand', label: 'Marka / kurum', max: 120 },
  { name: 'message', label: 'Mesaj', max: 4000, required: true },
];

const MIN_FILL_MS = 2500;
const MAX_BODY_BYTES = 20_000;
const PLAIN_ADDRESS = /^[^\s@"<>,;()[\]\\]+@[^\s@"<>,;()[\]\\]+\.[^\s@"<>,;()[\]\\]+$/;

/** An expected failure, with the message shown to the visitor. */
class FormError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/form') return handleForm(request, env);
    if (pathname.startsWith('/api/')) return json({ error: 'Bulunamadı' }, 404);
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

/** Answers the script with JSON, and a plain form post with a redirect. */
async function handleForm(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') return json({ error: 'Yalnızca POST' }, 405, { allow: 'POST' });

  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  try {
    const form = await readForm(request);
    // Bots are told it worked.
    if (!isBot(form)) await send(validate(form), env);
    return wantsJson ? json({ ok: true }) : redirect('/tesekkurler');
  } catch (error) {
    if (!(error instanceof FormError)) throw error;
    return wantsJson ? json({ error: error.message }, error.status) : redirect('/hata');
  }
}

async function readForm(request: Request): Promise<FormData> {
  const body = await readBody(request);
  const headers = { 'content-type': request.headers.get('content-type') ?? '' };
  try {
    return await new Response(body, { headers }).formData();
  } catch {
    throw new FormError('Form okunamadı');
  }
}

/** Counts while reading, because chunked requests declare no length. */
async function readBody(request: Request): Promise<Blob> {
  const tooLong = new FormError('Mesaj çok uzun', 413);
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) throw tooLong;

  const chunks: BlobPart[] = [];
  let size = 0;
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > MAX_BODY_BYTES) throw tooLong;
    chunks.push(chunk);
  }
  return new Blob(chunks);
}

/** Honeypot filled, or sent faster than a person types. `elapsed` is empty without JavaScript. */
function isBot(form: FormData) {
  const elapsed = Number(form.get('elapsed') || 0);
  return Boolean(form.get('website')) || (elapsed > 0 && elapsed < MIN_FILL_MS);
}

function validate(form: FormData): Submission {
  // An acknowledgement, not consent (KVKK Kurul 2026/347).
  if (form.get('notice') !== 'yes') {
    throw new FormError('Aydınlatma metnini okuduğunu işaretlemelisin');
  }

  const values: Record<string, string> = {};
  for (const { name, label, max, required } of FIELDS) {
    const value = clean(String(form.get(name) ?? ''), max);
    if (required && !value) throw new FormError(`${label} gerekli`);
    if (value) values[name] = value;
  }

  const topic = toTopic(form.get('topic'));
  if (topic === 'partnership' && !values.brand) throw new FormError('Marka / kurum gerekli');
  return { topic, values };
}

const toTopic = (value: unknown): Topic =>
  Object.hasOwn(TOPICS, String(value)) ? (value as Topic) : 'general';

/** Strips control characters, which could otherwise inject mail headers. */
const clean = (value: string, max: number) =>
  value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n?/g, '\n')
    .trim()
    .slice(0, max);

function compose({ topic, values }: Submission) {
  const { title } = TOPICS[topic];
  const brand = values.brand ? ` (${values.brand})` : '';
  const lines = FIELDS.filter(({ name }) => values[name]).map(
    ({ name, label }) => `${label}: ${values[name]}`,
  );
  return {
    subject: `${title}: ${values.name}${brand}`.replace(/[\r\n]/g, ' '),
    text: [`${title} · luthier.coffee`, '', ...lines, '', `Gönderim: ${istanbulTimestamp()}`].join(
      '\n',
    ),
  };
}

async function send(submission: Submission, env: Env) {
  const to = env[TOPICS[submission.topic].inbox];
  if (!env.MAILER || !env.MAIL_FROM || !to) {
    console.error('form: mail binding or addresses not configured');
    throw new FormError('Form şu an çalışmıyor', 503);
  }

  const mail = { from: { name: 'Luthier web', email: env.MAIL_FROM }, to, ...compose(submission) };
  const { contact } = submission.values;
  if (PLAIN_ADDRESS.test(contact)) {
    try {
      await env.MAILER.send({ ...mail, replyTo: contact });
      return;
    } catch {
      // The mail service may refuse the Reply-To; send without it below.
    }
  }
  try {
    await env.MAILER.send(mail);
  } catch (error) {
    console.error('form: send failed', error);
    throw new FormError('Gönderilemedi', 502);
  }
}

/** "18.12.2026 17.20" */
function istanbulTimestamp() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('tr-TR', {
      timeZone: 'Europe/Istanbul',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .map(({ type, value }) => [type, value]),
  );
  return `${parts.day}.${parts.month}.${parts.year} ${parts.hour}.${parts.minute}`;
}

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...headers,
    },
  });

const redirect = (location: string) => new Response(null, { status: 303, headers: { location } });
