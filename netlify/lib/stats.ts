// Each page view is one blob whose key holds the whole record, so views never
// overwrite each other and a day is read with a single listing.
export type Hit = {
  at: Date;
  path: string;
  source: string;
  first: boolean;
  device: 'phone' | 'computer';
  country: string;
  form: string;
};

// Previews write to their own store, so tests never mix with real visits.
export const storeName = (deployContext?: string) =>
  deployContext === 'production' ? 'site-stats' : 'site-stats-preview';

export function encodeHit(h: Hit): string {
  const iso = h.at.toISOString();
  const data = [
    h.path,
    h.source,
    h.first ? '1' : '0',
    h.device,
    h.country,
    h.form,
  ].map(encodeURIComponent);
  return `${iso.slice(0, 10)}/${iso.slice(11, 19)}|${data.join('|')}|${crypto.randomUUID().slice(0, 8)}`;
}

export type Row = { name: string; count: number };
export type Report = {
  from: string;
  to: string;
  views: number;
  visits: number;
  leads: number;
  days: { day: string; views: number; visits: number; leads: number }[];
  pages: Row[];
  sources: Row[];
  countries: Row[];
  devices: Row[];
  forms: Row[];
};

export function lastDays(count: number, now = new Date()): string[] {
  return Array.from({ length: count }, (_, i) =>
    new Date(now.getTime() - (count - 1 - i) * 86_400_000).toISOString().slice(0, 10),
  );
}

export function summarize(days: string[], keys: string[]): Report {
  const tally: Record<string, Map<string, number>> = {
    pages: new Map(),
    sources: new Map(),
    countries: new Map(),
    devices: new Map(),
    forms: new Map(),
  };
  const add = (group: string, name: string) =>
    tally[group].set(name, (tally[group].get(name) ?? 0) + 1);
  const byDay = new Map(days.map((day) => [day, { day, views: 0, visits: 0, leads: 0 }]));

  for (const key of keys) {
    const row = byDay.get(key.slice(0, 10));
    if (!row) continue;
    const [, path, source, first, device, country, form] = key.split('|').map(decodeURIComponent);
    if (form) {
      row.leads++;
      add('forms', form);
      continue;
    }
    row.views++;
    add('pages', path);
    if (first === '1') {
      row.visits++;
      add('sources', source || 'direct');
      add('countries', country || 'unknown');
      add('devices', device);
    }
  }

  const list = [...byDay.values()];
  const sum = (k: 'views' | 'visits' | 'leads') => list.reduce((n, d) => n + d[k], 0);
  const top = (group: string) =>
    [...tally[group]]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 30);
  return {
    from: days[0],
    to: days[days.length - 1],
    views: sum('views'),
    visits: sum('visits'),
    leads: sum('leads'),
    days: list,
    pages: top('pages'),
    sources: top('sources'),
    countries: top('countries'),
    devices: top('devices'),
    forms: top('forms'),
  };
}
