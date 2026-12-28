import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/shared/Container';
import guides from '@/content/guides/guides.json';

export const metadata: Metadata = {
  title: 'Guides for Afterschool & Tutoring Center Owners',
  description:
    'Short, plain guides for center owners: how to add coding classes, what a curriculum costs, and what to ask before you license one.',
  alternates: { canonical: '/guides' },
};

export default function GuidesPage() {
  return (
    <Container className="py-16 sm:py-20 md:py-24">
      <h1 className="max-w-3xl text-4xl font-bold sm:text-5xl">
        Guides for center owners
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-text-muted">
        Straight answers about adding coding and robotics to your center.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary"
          >
            <h2 className="text-xl font-bold">{g.title}</h2>
            <p className="mt-3 text-[15px] text-text-muted">{g.description}</p>
          </Link>
        ))}
      </div>
    </Container>
  );
}
