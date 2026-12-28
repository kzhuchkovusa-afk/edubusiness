/**
 * Canonical site URL, used for metadata, Open Graph, sitemap, and robots.
 * Override with NEXT_PUBLIC_SITE_URL; falls back to the production domain so a
 * missing variable can never publish wrong canonicals.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://profitforafterschool.com'
).replace(/\/+$/, '');
