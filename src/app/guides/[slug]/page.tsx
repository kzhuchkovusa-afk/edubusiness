import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Button from '@/components/shared/Button';
import Container from '@/components/shared/Container';
import JsonLd from '@/components/shared/JsonLd';
import { articleSchema, faqSchema } from '@/lib/schema';
import data from '@/content/guides/guides.json';

type Guide = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  answer: string;
  sections: {
    heading: string;
    paragraphs?: string[];
    list?: string[];
    table?: { head: string[]; rows: string[][] };
  }[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

const guides = data as Guide[];

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const g = guides.find((x) => x.slug === params.slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: {
      title: g.title,
      description: g.description,
      type: 'article',
      url: `/guides/${g.slug}`,
      images: ['/images/og-image.png'],
    },
  };
}

export default function GuidePage({ params }: Props) {
  const g = guides.find((x) => x.slug === params.slug);
  if (!g) notFound();
  const at = guides.indexOf(g);
  const next = [1, 2].map((i) => guides[(at + i) % guides.length]);
  const updated = new Date(g.updated).toLocaleDateString('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  });

  return (
    <Container className="py-16 sm:py-20">
      <JsonLd data={articleSchema({ ...g, path: `/guides/${g.slug}/` })} />
      <JsonLd data={faqSchema(g.faqs)} />
      <article className="mx-auto max-w-3xl">
        <Link href="/guides" className="text-sm font-semibold text-cyan hover:underline">
          ← All guides
        </Link>
        <h1 className="mt-4 text-3xl font-bold sm:text-5xl">{g.title}</h1>
        <p className="mt-3 text-sm text-text-muted">Updated {updated}</p>
        <p className="mt-6 rounded-2xl border border-border bg-surface p-6 text-lg">
          {g.answer}
        </p>

        {g.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-2xl font-bold">{s.heading}</h2>
            {s.table && (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
                <table className="w-full text-left text-[15px]">
                  <thead className="bg-surface">
                    <tr>
                      {s.table.head.map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r) => (
                      <tr key={r[0]} className="border-t border-border">
                        {r.map((c, i) => (
                          <td
                            key={i}
                            className={i === 0 ? 'px-4 py-3' : 'px-4 py-3 text-text-muted'}
                          >
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {s.list && (
              <ol className="mt-4 list-decimal space-y-3 pl-6 text-[17px] text-text-muted">
                {s.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            )}
            {s.paragraphs?.map((p) => (
              <p key={p} className="mt-4 text-[17px] text-text-muted">
                {p}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Common questions</h2>
          {g.faqs.map((f) => (
            <div key={f.q} className="mt-5">
              <h3 className="text-lg font-semibold">{f.q}</h3>
              <p className="mt-2 text-[17px] text-text-muted">{f.a}</p>
            </div>
          ))}
        </section>

        {g.sources.length > 0 && (
          <section className="mt-10 text-sm text-text-muted">
            <h2 className="text-base font-semibold text-text">Sources</h2>
            <ul className="mt-2 space-y-1">
              {g.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan hover:underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Read next</h2>
          <ul className="mt-4 space-y-2 text-[17px]">
            {next.map((n) => (
              <li key={n.slug}>
                <Link href={`/guides/${n.slug}`} className="text-cyan hover:underline">
                  {n.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/calculator" className="text-cyan hover:underline">
                Coding class profit calculator
              </Link>
            </li>
          </ul>
        </section>

        <div className="mt-12 rounded-2xl border border-border bg-surface p-7 text-center">
          <p className="text-xl font-bold">Test it with your own kids first.</p>
          <p className="mb-5 mt-2 text-text-muted">
            One complete lesson. Free. No credit card.
          </p>
          <Button href="/contact?demo=true" variant="gradient">
            Get a Free Demo Lesson
          </Button>
        </div>
      </article>
    </Container>
  );
}
