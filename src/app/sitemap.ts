import type { MetadataRoute } from 'next';
import { SanityContentRepository } from '@/infrastructure/repositories/SanityContentRepository';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://climb.xperiencehubs.com';
  const destinations = await new SanityContentRepository().listDestinations();

  const destinationEntries: MetadataRoute.Sitemap = destinations.map(dest => ({
    url: `${baseUrl}/destinos/${dest.slug}`,
    lastModified: new Date('2026-10-24T00:00:00-03:00'),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date('2026-10-24T00:00:00-03:00'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...destinationEntries,
    {
      url: `${baseUrl}/guia-escalada-iniciantes-sp`,
      lastModified: new Date('2026-10-24T00:00:00-03:00'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/politica-de-privacidade`,
      lastModified: new Date('2026-09-19T00:00:00-03:00'),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/termos-de-uso`,
      lastModified: new Date('2026-09-19T00:00:00-03:00'),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];
}
