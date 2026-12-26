import type { Config, Context } from '@netlify/functions';
import { getStore } from '@netlify/blobs';
import { encodeHit, storeName } from '../lib/stats';

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|curl|wget|python|monitor/i;
// Same names as in public/__forms.html.
const FORMS = ['homepage-demo', 'afterschool-demo', 'spanish-demo', 'korean-pilot', 'call-booking'];

// One small record per page view. No cookies, no IP address, no browser string.
export default async (req: Request, context: Context) => {
  const done = new Response(null, { status: 204 });
  const own = new URL(req.url).host;
  const origin = req.headers.get('origin');
  if (origin !== `https://${own}`) return done;
  if (BOTS.test(req.headers.get('user-agent') ?? '')) return done;

  const text = await req.text();
  if (text.length > 1000) return done;
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(text);
  } catch {
    return done;
  }
  if (!body || typeof body.path !== 'string') return done;
  // Letters, digits, slashes and dashes only: our own page addresses.
  if (!/^\/[a-z0-9/_-]{0,120}$/i.test(body.path)) return done;
  const form = FORMS.find((f) => f === body.form);
  if (body.form && !form) return done;

  const clean = (v: unknown) =>
    typeof v === 'string' && /^[a-z0-9._-]{1,60}$/i.test(v) ? v.toLowerCase() : '';

  const key = encodeHit({
    at: new Date(),
    path: body.path,
    source: clean(body.source),
    first: body.first === true,
    device: body.mobile === true ? 'phone' : 'computer',
    country: context.geo?.country?.code ?? '',
    form: form ?? '',
  });
  await getStore(storeName(context.deploy?.context)).set(key, '');
  return done;
};

export const config: Config = {
  path: '/api/hit',
  method: 'POST',
  rateLimit: { windowSize: 60, windowLimit: 60, aggregateBy: ['ip', 'domain'] },
};
