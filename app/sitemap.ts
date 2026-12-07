import type { MetadataRoute } from 'next';

import { caseStudies } from '@/content/projects';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    '',
    '/work',
    '/open-source',
    '/writing',
    '/resume',
    '/contact',
  ];

  return [
    ...pages.map((path) => ({
      url: `${site.url}${path}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.8,
    })),
    ...caseStudies.map((study) => ({
      url: `${site.url}/work/${study.slug}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
