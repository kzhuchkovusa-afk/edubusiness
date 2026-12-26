import { SITE_URL } from '@/lib/site';

/**
 * schema.org data. Rule: only mark up facts a visitor can also read on the
 * page. No ratings or reviews until real ones are published on the site.
 */

const ORG_ID = `${SITE_URL}/#organization`;

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'GoCoding',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/logo.png`,
      sameAs: ['https://www.linkedin.com/company/gocoding-afterschool/'],
      description:
        'Licensed STEM curriculum (coding, robotics, digital art) for independent afterschool and tutoring centers.',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'GoCoding',
      url: `${SITE_URL}/`,
      publisher: { '@id': ORG_ID },
    },
  ],
};

export const licenseSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'GoCoding STEM curriculum license',
  serviceType: 'Licensed STEM curriculum for afterschool and tutoring centers',
  description:
    'One program of 24–35 core scripted lessons plus extras in coding, robotics, or digital art, with homework, assessments, parent report templates, and a marketing kit. Flat monthly price, no per-student fee, no contract.',
  provider: { '@id': ORG_ID },
  audience: {
    '@type': 'BusinessAudience',
    audienceType: 'Independent afterschool and tutoring center owners',
  },
  offers: {
    '@type': 'Offer',
    url: `${SITE_URL}/pricing/`,
    price: '40',
    priceCurrency: 'USD',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: '40',
      priceCurrency: 'USD',
      unitCode: 'MON',
      unitText: 'month per program',
    },
  },
};

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(a: {
  title: string;
  description: string;
  path: string;
  updated: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    mainEntityOfPage: `${SITE_URL}${a.path}`,
    datePublished: a.updated,
    dateModified: a.updated,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}
