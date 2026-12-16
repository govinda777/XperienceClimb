import { unstable_cache } from 'next/cache';
import type { SanityClient } from 'next-sanity';
import type {
  ActiveSiteContent,
  DestinationSummary,
  IContentRepository,
} from '@/core/repositories/IContentRepository';
import type { CommunityData } from '@/core/entities/Community';
import type { ThemeConfig } from '@/themes/types';
import type { PackageType } from '@/types';
import { getSanityServerClient, sanityConfig } from '@/infrastructure/sanity/client';
import {
  ALL_CALENDAR_EVENTS_QUERY,
  ALL_DESTINATIONS_QUERY,
  ALL_FAQ_ITEMS_QUERY,
  ALL_PACKAGES_QUERY,
  COMMUNITY_DATA_QUERY,
  DESTINATION_BY_SLUG_QUERY,
  DESTINATION_SUMMARIES_QUERY,
  SITE_SETTINGS_QUERY,
} from '@/infrastructure/sanity/queries';
import {
  buildCommunityData,
  mapSanityDestinationToThemeConfig,
  mapSanityPackageToPackageType,
  mergeCollectionsIntoTheme,
  type SanityCalendarEventQueryRow,
  type SanityFaqItemQueryRow,
} from '@/infrastructure/sanity/mappers/contentMapper';
import { SITE_CONTENT_SEED } from '../../../sanity/seed/site-content.seed';
import type {
  SanityDestinationDoc,
  SanityInstructorDoc,
  SanityPackageDoc,
  SanityPartnerDoc,
  SanitySafetyProcedureDoc,
  SanityVisitedLocationDoc,
} from '../../../sanity/seed/seed.schema';

export const SANITY_CACHE_TAGS = {
  siteSettings: 'site-settings',
  destinations: 'destinations',
  destination: (slug: string) => `destination:${slug}`,
  packages: 'packages',
  calendarEvents: 'calendar-events',
  faqItems: 'faq-items',
  community: 'community',
  sitemap: 'sitemap',
} as const;

const DEFAULT_REVALIDATE_SECONDS = 3600;

interface SiteSettingsQueryResult {
  baseTripDate?: string;
  isBaseTripSoldOut?: boolean;
  contactInfo?: ActiveSiteContent['contactInfo'];
  defaultSeo?: ActiveSiteContent['defaultSeo'];
  activeDestination?: {
    _id: string;
    slug?: { current?: string };
    isPublished?: boolean;
  };
}

interface CommunityQueryResult {
  instructors: SanityInstructorDoc[];
  partners: SanityPartnerDoc[];
  safetyProcedures: SanitySafetyProcedureDoc[];
  visitedLocations: SanityVisitedLocationDoc[];
}

export function isSanityCmsEnabled(): boolean {
  if (process.env.CMS_CONTENT_ENABLED === 'false') {
    return false;
  }
  if (process.env.NODE_ENV === 'test' && process.env.CMS_CONTENT_ENABLED !== 'true') {
    return false;
  }
  return Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || sanityConfig.projectId);
}

function getFallbackThemes(): ThemeConfig[] {
  return SITE_CONTENT_SEED.destinations
    .map(doc => mapSanityDestinationToThemeConfig(doc))
    .filter((t): t is ThemeConfig => t !== null);
}

function getFallbackActiveSite(): ActiveSiteContent {
  const availableThemes = getFallbackThemes();
  const activeId = SITE_CONTENT_SEED.siteSettings.activeDestination._ref.replace(
    /^destination-/,
    ''
  );
  const activeTheme = availableThemes.find(t => t.id === activeId) || availableThemes[0];

  return {
    activeDestinationSlug: activeTheme.id,
    activeTheme,
    availableThemes,
    baseTripDate: SITE_CONTENT_SEED.siteSettings.baseTripDate,
    isBaseTripSoldOut: SITE_CONTENT_SEED.siteSettings.isBaseTripSoldOut,
    contactInfo: SITE_CONTENT_SEED.siteSettings.contactInfo,
    defaultSeo: SITE_CONTENT_SEED.siteSettings.defaultSeo,
    source: 'seed-fallback',
  };
}

export class SanityContentRepository implements IContentRepository {
  private readonly getClient: () => SanityClient;
  private readonly cmsEnabled: () => boolean;
  private readonly useNextCache: boolean;

  constructor(options?: { client?: SanityClient; cmsEnabled?: boolean; useNextCache?: boolean }) {
    this.getClient = () => options?.client ?? getSanityServerClient();
    this.cmsEnabled = () =>
      options?.cmsEnabled !== undefined ? options.cmsEnabled : isSanityCmsEnabled();
    this.useNextCache = options?.useNextCache ?? typeof unstable_cache === 'function';
  }

  private async fetchWithCache<T>(
    keyParts: string[],
    tags: string[],
    fetcher: () => Promise<T>
  ): Promise<T> {
    if (!this.useNextCache) {
      return fetcher();
    }
    try {
      const cachedFn = unstable_cache(fetcher, keyParts, {
        tags,
        revalidate: DEFAULT_REVALIDATE_SECONDS,
      });
      return await cachedFn();
    } catch {
      // Fallback for unit-test/non-Next-request runtimes where incrementalCache is absent
      return fetcher();
    }
  }

  async getActiveSite(): Promise<ActiveSiteContent> {
    if (!this.cmsEnabled()) {
      return getFallbackActiveSite();
    }

    try {
      const [settings, destinations] = await Promise.all([
        this.fetchWithCache<SiteSettingsQueryResult | null>(
          ['sanity-site-settings', sanityConfig.dataset],
          [SANITY_CACHE_TAGS.siteSettings, SANITY_CACHE_TAGS.destinations],
          () => this.getClient().fetch(SITE_SETTINGS_QUERY)
        ),
        this.listAllThemes(),
      ]);

      const activeSlug = settings?.activeDestination?.slug?.current;
      const activeIsPublished = settings?.activeDestination?.isPublished === true;

      if (!settings || !activeSlug || !activeIsPublished || destinations.length === 0) {
        console.warn(
          '[SanityContentRepository] Invalid activeDestination in Sanity; using seed fallback.'
        );
        return getFallbackActiveSite();
      }

      const activeTheme = destinations.find(t => t.id === activeSlug);
      if (!activeTheme) {
        console.warn(
          `[SanityContentRepository] Active theme "${activeSlug}" failed mapping; using seed fallback.`
        );
        return getFallbackActiveSite();
      }

      return {
        activeDestinationSlug: activeSlug,
        activeTheme,
        availableThemes: destinations,
        baseTripDate: settings.baseTripDate || SITE_CONTENT_SEED.siteSettings.baseTripDate,
        isBaseTripSoldOut: Boolean(settings.isBaseTripSoldOut),
        contactInfo: settings.contactInfo || SITE_CONTENT_SEED.siteSettings.contactInfo,
        defaultSeo: settings.defaultSeo || SITE_CONTENT_SEED.siteSettings.defaultSeo,
        source: 'sanity',
      };
    } catch (error) {
      console.error('[SanityContentRepository] Failed to fetch active site from Sanity:', error);
      return getFallbackActiveSite();
    }
  }

  async getDestinationBySlug(slug: string): Promise<ThemeConfig | null> {
    if (!this.cmsEnabled()) {
      return getFallbackThemes().find(t => t.id === slug) || null;
    }

    try {
      const [doc, collections] = await Promise.all([
        this.fetchWithCache<SanityDestinationDoc | null>(
          ['sanity-destination', sanityConfig.dataset, slug],
          [SANITY_CACHE_TAGS.destinations, SANITY_CACHE_TAGS.destination(slug)],
          () => this.getClient().fetch(DESTINATION_BY_SLUG_QUERY, { slug })
        ),
        this.fetchThemeCollections(),
      ]);

      const mapped = mapSanityDestinationToThemeConfig(doc);
      if (mapped) return mergeCollectionsIntoTheme(mapped, collections);

      return getFallbackThemes().find(t => t.id === slug) || null;
    } catch (error) {
      console.error(`[SanityContentRepository] Failed to fetch destination "${slug}":`, error);
      return getFallbackThemes().find(t => t.id === slug) || null;
    }
  }

  async listDestinations(): Promise<DestinationSummary[]> {
    if (!this.cmsEnabled()) {
      return SITE_CONTENT_SEED.destinations
        .filter(d => d.isPublished)
        .map(d => ({
          id: d.slug.current,
          slug: d.slug.current,
          name: d.name,
          isPublished: d.isPublished,
        }));
    }

    try {
      const rows = await this.fetchWithCache<DestinationSummary[]>(
        ['sanity-destination-summaries', sanityConfig.dataset],
        [SANITY_CACHE_TAGS.destinations, SANITY_CACHE_TAGS.sitemap],
        () => this.getClient().fetch(DESTINATION_SUMMARIES_QUERY)
      );
      if (Array.isArray(rows) && rows.length > 0) {
        return rows;
      }
    } catch (error) {
      console.error('[SanityContentRepository] Failed to list destination summaries:', error);
    }

    return SITE_CONTENT_SEED.destinations
      .filter(d => d.isPublished)
      .map(d => ({
        id: d.slug.current,
        slug: d.slug.current,
        name: d.name,
        isPublished: d.isPublished,
      }));
  }

  async listAllThemes(): Promise<ThemeConfig[]> {
    if (!this.cmsEnabled()) {
      return getFallbackThemes();
    }

    try {
      const [docs, collections] = await Promise.all([
        this.fetchWithCache<SanityDestinationDoc[]>(
          ['sanity-all-destinations', sanityConfig.dataset],
          [SANITY_CACHE_TAGS.destinations],
          () => this.getClient().fetch(ALL_DESTINATIONS_QUERY)
        ),
        this.fetchThemeCollections(),
      ]);

      const mapped = (docs || [])
        .map(d => mapSanityDestinationToThemeConfig(d))
        .filter((t): t is ThemeConfig => t !== null)
        .map(theme => mergeCollectionsIntoTheme(theme, collections));

      if (mapped.length > 0) {
        return mapped;
      }
    } catch (error) {
      console.error('[SanityContentRepository] Failed to list destinations:', error);
    }

    return getFallbackThemes();
  }

  private async listCalendarEvents(): Promise<SanityCalendarEventQueryRow[]> {
    if (!this.cmsEnabled()) return [];

    try {
      const rows = await this.fetchWithCache<SanityCalendarEventQueryRow[]>(
        ['sanity-calendar-events', sanityConfig.dataset],
        [SANITY_CACHE_TAGS.calendarEvents],
        () => this.getClient().fetch(ALL_CALENDAR_EVENTS_QUERY)
      );
      return Array.isArray(rows) ? rows : [];
    } catch (error) {
      console.error('[SanityContentRepository] Failed to fetch calendar events:', error);
      return [];
    }
  }

  private async listFaqItems(): Promise<SanityFaqItemQueryRow[]> {
    if (!this.cmsEnabled()) return [];

    try {
      const rows = await this.fetchWithCache<SanityFaqItemQueryRow[]>(
        ['sanity-faq-items', sanityConfig.dataset],
        [SANITY_CACHE_TAGS.faqItems],
        () => this.getClient().fetch(ALL_FAQ_ITEMS_QUERY)
      );
      return Array.isArray(rows) ? rows : [];
    } catch (error) {
      console.error('[SanityContentRepository] Failed to fetch FAQ items:', error);
      return [];
    }
  }

  private async fetchThemeCollections() {
    const [packages, calendarEvents, faqItems, community] = await Promise.all([
      this.listPackages(),
      this.listCalendarEvents(),
      this.listFaqItems(),
      this.getCommunityData(),
    ]);

    return {
      packages,
      calendarEvents,
      faqItems,
      community,
    };
  }

  async listPackages(): Promise<PackageType[]> {
    if (!this.cmsEnabled()) {
      return SITE_CONTENT_SEED.packages.map(mapSanityPackageToPackageType);
    }

    try {
      const docs = await this.fetchWithCache<SanityPackageDoc[]>(
        ['sanity-packages', sanityConfig.dataset],
        [SANITY_CACHE_TAGS.packages],
        () => this.getClient().fetch(ALL_PACKAGES_QUERY)
      );

      if (Array.isArray(docs) && docs.length > 0) {
        return docs.map(mapSanityPackageToPackageType);
      }
    } catch (error) {
      console.error('[SanityContentRepository] Failed to fetch packages:', error);
    }

    return SITE_CONTENT_SEED.packages.map(mapSanityPackageToPackageType);
  }

  async getCommunityData(): Promise<CommunityData> {
    if (!this.cmsEnabled()) {
      return buildCommunityData({
        instructors: SITE_CONTENT_SEED.instructors,
        partners: SITE_CONTENT_SEED.partners,
        safetyProcedures: SITE_CONTENT_SEED.safetyProcedures,
        visitedLocations: SITE_CONTENT_SEED.visitedLocations,
      });
    }

    try {
      const raw = await this.fetchWithCache<CommunityQueryResult>(
        ['sanity-community', sanityConfig.dataset],
        [SANITY_CACHE_TAGS.community],
        () => this.getClient().fetch(COMMUNITY_DATA_QUERY)
      );

      if (
        raw &&
        (raw.instructors?.length || raw.partners?.length || raw.visitedLocations?.length)
      ) {
        return buildCommunityData(raw);
      }
    } catch (error) {
      console.error('[SanityContentRepository] Failed to fetch community data:', error);
    }

    return buildCommunityData({
      instructors: SITE_CONTENT_SEED.instructors,
      partners: SITE_CONTENT_SEED.partners,
      safetyProcedures: SITE_CONTENT_SEED.safetyProcedures,
      visitedLocations: SITE_CONTENT_SEED.visitedLocations,
    });
  }
}
