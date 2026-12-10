import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const pages: { path: string; priority: number }[] = [
  { path: '', priority: 1 },
  { path: '/services', priority: 0.9 },
  { path: '/portfolio', priority: 0.8 },
  { path: '/subsidiaries', priority: 0.7 },
  { path: '/about', priority: 0.7 },
  { path: '/team', priority: 0.6 },
  { path: '/contact', priority: 0.8 },
  { path: '/privacy', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return pages.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: now, priority: p.priority }));
}
