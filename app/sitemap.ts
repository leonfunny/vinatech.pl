import { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vinatech.pl';

  const pages = [
    '',
    '/solutions',
    '/facebook-ai',
    '/case-studies',
    '/technology',
    '/about',
    '/blog',
    '/contact',
    '/privacy',
    '/terms',
  ];

  const sitemap: MetadataRoute.Sitemap = [];

  // Generate sitemap for all locales
  for (const locale of locales) {
    for (const page of pages) {
      sitemap.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === '/blog' ? 'weekly' : 'monthly',
        priority: page === '' ? 1.0 : page === '/contact' ? 0.9 : 0.8,
      });
    }
  }

  return sitemap;
}
