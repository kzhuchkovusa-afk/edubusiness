'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Report, Row } from '../../../netlify/lib/stats';
import { OWNER_FLAG } from '@/lib/track';

const KEY = 'gocoding-stats-key';
const PERIODS = [7, 30, 90];

const NAMES: Record<string, string> = {
  direct: 'Напрямую или неизвестно',
  phone: 'Телефон',
  computer: 'Компьютер или планшет',
  unknown: 'Неизвестно',
  '/': 'Главная',
};

function List({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5">
      <h2 className="font-bold">{title}</h2>
      {rows.length === 0 && <p className="mt-3 text-sm text-text-muted">Пока пусто</p>}
      <ul className="mt-3 space-y-2 text-[15px]">
        {rows.slice(0, 10).map((r) => (
          <li key={r.name} className="flex justify-between gap-4">
            <span className="min-w-0 break-words text-text-muted">{NAMES[r.name] ?? r.name}</span>
            <span className="font-mono font-semibold">{r.count}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function StatsBoard() {
  const [key, setKey] = useState('');
  const [days, setDays] = useState(30);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState('');

  const load = useCallback(async (secret: string, period: number) => {
    setError('');
    try {
      const res = await fetch(`/api/stats?days=${period}`, {
        headers: { Authorization: `Bearer ${secret}` },
      });
      if (res.status === 401) {
        setReport(null);
        setError('Ключ не подошёл. Проверь, что он скопирован целиком.');
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setReport(await res.json());
      localStorage.setItem(KEY, secret);
      localStorage.setItem(OWNER_FLAG, '1');
    } catch {
      setError('Не удалось загрузить данные. Попробуй ещё раз через минуту.');
    }
  }, []);

  useEffect(() => {
    // The key may come after "#", which browsers never send to a server.
    const fromLink = window.location.hash.slice(1);
    if (fromLink) window.history.replaceState(null, '', window.location.pathname);
    const secret = fromLink || localStorage.getItem(KEY) || '';
    setKey(secret);
    if (secret) load(secret, 30);
  }, [load]);

  if (!report) {
    return (
      <form
        className="mt-8 flex flex-wrap gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          load(key.trim(), days);
        }}
      >
        <label htmlFor="stats-key" className="w-full text-text-muted">
          Введи ключ доступа
        </label>
        <input
          id="stats-key"
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          className="min-w-0 flex-1 rounded-xl border border-border bg-surface px-4 py-3 text-text"
        />
        <button type="submit" className="rounded-xl bg-brand px-6 py-3 font-bold text-white">
          Открыть
        </button>
        {error && <p role="alert" className="w-full text-red-400">{error}</p>}
      </form>
    );
  }

  const max = Math.max(1, ...report.days.map((d) => d.visits));
  const totals = [
    ['Визиты', report.visits],
    ['Просмотры страниц', report.views],
    ['Заявки', report.leads],
  ] as const;

  return (
    <>
      <div className="mt-6 flex flex-wrap gap-2">
        {PERIODS.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={p === days}
            onClick={() => {
              setDays(p);
              load(key, p);
            }}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${
              p === days ? 'border-cyan text-cyan' : 'border-border text-text-muted'
            }`}
          >
            {p} дней
          </button>
        ))}
      </div>
      {error && <p role="alert" className="mt-4 text-red-400">{error}</p>}

      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        {totals.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-border bg-surface p-5">
            <dt className="text-sm text-text-muted">{label}</dt>
            <dd className="mt-1 text-4xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
        <h2 className="font-bold">Визиты по дням</h2>
        <p className="text-sm text-text-muted">Самый активный день: {Math.max(...report.days.map((d) => d.visits))}</p>
        <div className="mt-4 flex h-32 items-end gap-0.5">
          {report.days.map((d) => (
            <div
              key={d.day}
              title={`${d.day}: визитов ${d.visits}, просмотров ${d.views}, заявок ${d.leads}`}
              className="flex h-full flex-1 items-end"
            >
              <div
                className="w-full rounded-t bg-cyan"
                style={{ height: d.visits ? `${(d.visits / max) * 100}%` : '1px' }}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-text-muted">
          <span>{report.from}</span>
          <span>{report.to}</span>
        </div>
      </section>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <List title="Откуда пришли" rows={report.sources} />
        <List title="Какие страницы смотрят" rows={report.pages} />
        <List title="Заявки по формам" rows={report.forms} />
        <List title="Страны" rows={report.countries} />
        <List title="Устройства" rows={report.devices} />
      </div>
      <p className="mt-6 text-sm text-text-muted">
        Визит считается с первой открытой страницы. Боты, которые себя называют, и твой браузер не
        учитываются. Дни считаются по UTC.
      </p>
    </>
  );
}
