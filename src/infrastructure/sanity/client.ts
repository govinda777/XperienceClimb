import { createClient, type SanityClient } from 'next-sanity';

export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '43m62r6e',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'staging',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-12-01',
  useCdn: false,
} as const;

let cachedClient: SanityClient | null = null;

/**
 * Server-only Sanity client (zero static API tokens — reads public datasets only).
 * Throws immediately if accidentally imported/invoked from a browser bundle.
 */
export function getSanityServerClient(): SanityClient {
  if (typeof window !== 'undefined') {
    throw new Error('getSanityServerClient() must only be called on the server.');
  }

  if (!cachedClient) {
    cachedClient = createClient({
      projectId: sanityConfig.projectId,
      dataset: sanityConfig.dataset,
      apiVersion: sanityConfig.apiVersion,
      useCdn: sanityConfig.useCdn,
      perspective: 'published',
    });
  }

  return cachedClient;
}
