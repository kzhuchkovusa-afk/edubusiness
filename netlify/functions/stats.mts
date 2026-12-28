import { createHash, timingSafeEqual } from 'node:crypto';
import type { Config, Context } from '@netlify/functions';
import { getStore } from '@netlify/blobs';
import { lastDays, storeName, summarize } from '../lib/stats';

const hash = (s: string) => createHash('sha256').update(s).digest();

export default async (req: Request, context: Context) => {
  const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
  const secret = Netlify.env.get('STATS_KEY');
  const given = (req.headers.get('authorization') ?? '').replace(/^Bearer /, '');
  if (!secret || !timingSafeEqual(hash(given), hash(secret))) {
    return Response.json({ error: 'Wrong key' }, { status: 401, headers });
  }

  const asked = Number(new URL(req.url).searchParams.get('days')) || 30;
  const days = lastDays(Math.min(Math.max(Math.trunc(asked), 1), 90));
  const store = getStore(storeName(context.deploy?.context));
  const lists = await Promise.all(days.map((day) => store.list({ prefix: `${day}/` })));
  const keys = lists.flatMap((l) => l.blobs.map((b) => b.key));
  return Response.json(summarize(days, keys), { headers });
};

export const config: Config = {
  path: '/api/stats',
  method: 'GET',
  rateLimit: { windowSize: 60, windowLimit: 30, aggregateBy: ['ip', 'domain'] },
};
