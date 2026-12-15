import type { ThemeConfig } from '@/themes/types';
import type { PackageType } from '@/types';
import type { CommunityData } from '@/core/entities/Community';

export interface ActiveSiteContent {
  activeDestinationSlug: string;
  activeTheme: ThemeConfig;
  availableThemes: ThemeConfig[];
  baseTripDate: string;
  isBaseTripSoldOut: boolean;
  contactInfo: {
    address: string;
    distance: string;
    phone: string;
    email: string;
    instagram: string;
  };
  defaultSeo: {
    title: string;
    description: string;
    canonicalUrl: string;
    ogImage: string;
  };
  source: 'sanity' | 'seed-fallback';
}

export interface DestinationSummary {
  id: string;
  slug: string;
  name: string;
  isPublished: boolean;
}

export interface IContentRepository {
  getActiveSite(): Promise<ActiveSiteContent>;
  getDestinationBySlug(slug: string): Promise<ThemeConfig | null>;
  listDestinations(): Promise<DestinationSummary[]>;
  listAllThemes(): Promise<ThemeConfig[]>;
  listPackages(): Promise<PackageType[]>;
  getCommunityData(): Promise<CommunityData>;
}
