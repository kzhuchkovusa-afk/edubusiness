import Link from 'next/link';
import Container from '@/components/shared/Container';
import Logo from './Logo';
import { ArrowUpRight } from 'lucide-react';

const cols = [
  {
    heading: 'Explore',
    links: [
      { href: '/programs', label: 'All Programs' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/for-tutoring-centers', label: 'For Tutoring Centers' },
      { href: '/for-coding-centers', label: 'For Coding Centers' },
      { href: '/for-afterschool-centers', label: 'For Afterschool Centers' },
      { href: '/for-language-schools', label: 'For Language Schools' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/guides', label: 'Guides for Owners' },
      { href: '/calculator', label: 'Profit Calculator' },
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
      { href: '/contact?demo=true', label: 'Get a Free Demo Lesson' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-ink">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Logo withTagline />
            <p className="mt-4 max-w-xs text-sm text-ink-muted">
              Licensed STEM curriculum for independent afterschool and tutoring
              centers.
            </p>
            <a
              href="https://gocoding.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan hover:underline"
            >
              Part of the GoCoding network — gocoding.tech
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://alexkey.tech/trial-lessons?utm_source=profitforafterschool&utm_medium=site&utm_campaign=footer"
              target="_blank"
              rel="noopener"
              className="mt-2 flex w-fit items-center gap-1 text-sm font-semibold text-cyan hover:underline"
            >
              Free trial lessons at alexkey.tech
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/company/gocoding-afterschool/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex w-fit items-center gap-1 text-sm font-semibold text-cyan hover:underline"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          {cols.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-ink-muted">
                {col.heading}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-ink-text/85 hover:text-cyan"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/8 pt-6 text-sm text-ink-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} GoCoding. All rights reserved.</p>
          <Link href="/privacy" className="hover:text-cyan hover:underline">
            Privacy Policy
          </Link>
          <p>Built for independent education businesses.</p>
        </div>
      </Container>
    </footer>
  );
}
