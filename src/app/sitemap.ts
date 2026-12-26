import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import guides from '@/content/guides/guides.json';

// Trailing slashes match `trailingSlash: true`, so no listed URL redirects.
const paths = [
  '/',
  '/for-tutoring-centers/',
  '/for-coding-centers/',
  '/for-afterschool-centers/',
  '/for-language-schools/',
  '/for-spanish-schools/',
  '/for-chinese-schools/',
  '/for-russian-schools/',
  '/for-korean-schools/',
  '/programs/',
  '/pricing/',
  '/guides/',
  '/calculator/',
  '/about/',
  '/contact/',
  '/privacy/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...paths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...guides.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}/`,
      lastModified: g.updated,
    })),
  ];
}
