jest.mock('next/cache', () => ({
  unstable_cache: (fn: unknown) => fn,
}));
jest.mock('next-sanity', () => ({
  createClient: jest.fn(),
}));

import type { SanityClient } from 'next-sanity';
import { SanityContentRepository } from '@/infrastructure/repositories/SanityContentRepository';
import {
  buildCommunityData,
  isValidVisualTheme,
  mapSanityDestinationToThemeConfig,
  mapSanityPackageToPackageType,
} from '@/infrastructure/sanity/mappers/contentMapper';
import * as queries from '@/infrastructure/sanity/queries';
import { SITE_CONTENT_SEED } from '../../../../sanity/seed/site-content.seed';
import { pedraBellaTheme } from '@/themes/configs/pedra-bela';
import { fazendaIpanemaTheme } from '@/themes/configs/fazenda-ipanema';
import { PACKAGES } from '@/lib/constants';
import { COMMUNITY_DATA } from '@/lib/community-data';

describe('SanityContentRepository & Mappers (ADR 0004 - Phase 3)', () => {
  describe('GROQ Query Contracts', () => {
    it('filters out unpublished drafts in all public queries', () => {
      expect(queries.SITE_SETTINGS_QUERY).toContain('!(_id in path("drafts.**"))');
      expect(queries.ALL_DESTINATIONS_QUERY).toContain('!(_id in path("drafts.**"))');
      expect(queries.DESTINATION_BY_SLUG_QUERY).toContain('!(_id in path("drafts.**"))');
      expect(queries.DESTINATION_SUMMARIES_QUERY).toContain('!(_id in path("drafts.**"))');
      expect(queries.ALL_PACKAGES_QUERY).toContain('!(_id in path("drafts.**"))');
      expect(queries.COMMUNITY_DATA_QUERY).toContain('!(_id in path("drafts.**"))');
    });
  });

  describe('Content Mappers (1:1 Parity & Validation)', () => {
    it('maps Pedra Bela and Fazenda Ipanema seed documents to exact ThemeConfig parity', () => {
      const pbDoc = SITE_CONTENT_SEED.destinations.find(d => d.slug.current === 'pedra-bela');
      const fiDoc = SITE_CONTENT_SEED.destinations.find(d => d.slug.current === 'fazenda-ipanema');

      const mappedPb = mapSanityDestinationToThemeConfig(pbDoc);
      const mappedFi = mapSanityDestinationToThemeConfig(fiDoc);

      expect(mappedPb).toEqual(pedraBellaTheme);
      expect(mappedFi).toEqual(fazendaIpanemaTheme);
    });

    it('rejects destinations with missing slug or invalid HEX visual palette', () => {
      const pbDoc = SITE_CONTENT_SEED.destinations[0];

      expect(
        mapSanityDestinationToThemeConfig({ ...pbDoc, slug: { _type: 'slug', current: '' } })
      ).toBeNull();
      expect(
        isValidVisualTheme({
          ...pbDoc.visual,
          primaryColor: 'not-a-hex-color',
        })
      ).toBe(false);
      expect(
        mapSanityDestinationToThemeConfig({
          ...pbDoc,
          visual: { ...pbDoc.visual, primaryColor: 'rgb(0,0,0)' },
        })
      ).toBeNull();
    });

    it('maps Sanity packages to exact PackageType parity', () => {
      const mapped = SITE_CONTENT_SEED.packages.map(mapSanityPackageToPackageType);
      expect(mapped).toMatchObject(Object.values(PACKAGES));
    });

    it('maps Sanity community docs to CommunityData parity', () => {
      const mapped = buildCommunityData({
        instructors: SITE_CONTENT_SEED.instructors,
        partners: SITE_CONTENT_SEED.partners,
        safetyProcedures: SITE_CONTENT_SEED.safetyProcedures,
        visitedLocations: SITE_CONTENT_SEED.visitedLocations,
      });

      expect(mapped.partners).toHaveLength(COMMUNITY_DATA.partners.length);
      mapped.partners.forEach((partner, idx) => {
        const expected = COMMUNITY_DATA.partners[idx];
        expect(partner.id).toBe(expected.id);
        expect(partner.name).toBe(expected.name);
        expect(partner.description).toBe(expected.description);
        expect(partner.logo).toBe(expected.logo);
        expect(partner.website).toBe(expected.website);
        expect(partner.category).toBe(expected.category);
        expect(partner.location).toEqual(expected.location);
        expect(partner.contact).toEqual(expected.contact);
        expect(partner.services).toEqual(expected.services);
        expect(partner.isActive).toBe(expected.isActive);
      });
      expect(mapped.instructors).toHaveLength(COMMUNITY_DATA.instructors.length);
      expect(mapped.instructors[0].name).toBe(COMMUNITY_DATA.instructors[0].name);
      expect(mapped.safetyProcedures).toEqual(COMMUNITY_DATA.safetyProcedures);
      expect(mapped.visitedLocations).toHaveLength(COMMUNITY_DATA.visitedLocations.length);
      expect(mapped.statistics.totalPartners).toBe(COMMUNITY_DATA.statistics.totalPartners);
      expect(mapped.statistics.totalInstructors).toBe(COMMUNITY_DATA.statistics.totalInstructors);
    });
  });

  describe('Repository Fetching & Fallback Behavior', () => {
    it('returns Sanity data when CMS is enabled and Sanity responds with published activeDestination', async () => {
      const mockFetch = jest.fn(async (query: string, params?: { slug?: string }) => {
        if (query === queries.SITE_SETTINGS_QUERY) {
          return {
            baseTripDate: '2027-01-23',
            isBaseTripSoldOut: true,
            contactInfo: SITE_CONTENT_SEED.siteSettings.contactInfo,
            defaultSeo: SITE_CONTENT_SEED.siteSettings.defaultSeo,
            activeDestination: {
              _id: 'destination-fazenda-ipanema',
              slug: { current: 'fazenda-ipanema' },
              isPublished: true,
            },
          };
        }
        if (query === queries.ALL_DESTINATIONS_QUERY) {
          return SITE_CONTENT_SEED.destinations;
        }
        if (query === queries.DESTINATION_BY_SLUG_QUERY) {
          return SITE_CONTENT_SEED.destinations.find(d => d.slug.current === params?.slug) || null;
        }
        if (query === queries.ALL_PACKAGES_QUERY) {
          return SITE_CONTENT_SEED.packages;
        }
        if (query === queries.COMMUNITY_DATA_QUERY) {
          return {
            instructors: SITE_CONTENT_SEED.instructors,
            partners: SITE_CONTENT_SEED.partners,
            safetyProcedures: SITE_CONTENT_SEED.safetyProcedures,
            visitedLocations: SITE_CONTENT_SEED.visitedLocations,
          };
        }
        return null;
      });

      const repo = new SanityContentRepository({
        client: { fetch: mockFetch } as unknown as SanityClient,
        cmsEnabled: true,
        useNextCache: false,
      });

      const active = await repo.getActiveSite();
      expect(active.source).toBe('sanity');
      expect(active.activeDestinationSlug).toBe('fazenda-ipanema');
      expect(active.baseTripDate).toBe('2027-01-23');
      expect(active.isBaseTripSoldOut).toBe(true);
      expect(active.activeTheme.id).toBe('fazenda-ipanema');

      const dest = await repo.getDestinationBySlug('pedra-bela');
      expect(dest?.id).toBe('pedra-bela');

      const pkgs = await repo.listPackages();
      expect(pkgs).toHaveLength(SITE_CONTENT_SEED.packages.length);

      const community = await repo.getCommunityData();
      expect(community.instructors).toHaveLength(1);
    });

    it('falls back safely to seed snapshot when activeDestination is unpublished or missing', async () => {
      const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
      const mockFetch = jest.fn(async (query: string) => {
        if (query === queries.SITE_SETTINGS_QUERY) {
          return {
            activeDestination: {
              _id: 'destination-fazenda-ipanema',
              slug: { current: 'fazenda-ipanema' },
              isPublished: false,
            },
          };
        }
        if (query === queries.ALL_DESTINATIONS_QUERY) {
          return SITE_CONTENT_SEED.destinations;
        }
        return null;
      });

      const repo = new SanityContentRepository({
        client: { fetch: mockFetch } as unknown as SanityClient,
        cmsEnabled: true,
        useNextCache: false,
      });

      const active = await repo.getActiveSite();
      expect(active.source).toBe('seed-fallback');
      expect(active.activeDestinationSlug).toBe('pedra-bela');
      warnSpy.mockRestore();
    });

    it('falls back safely when Sanity throws a network error', async () => {
      const errSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      const mockFetch = jest.fn(async () => {
        throw new Error('ECONNREFUSED');
      });

      const repo = new SanityContentRepository({
        client: { fetch: mockFetch } as unknown as SanityClient,
        cmsEnabled: true,
        useNextCache: false,
      });

      const active = await repo.getActiveSite();
      expect(active.source).toBe('seed-fallback');
      expect(active.activeTheme.id).toBe('pedra-bela');

      const pkgs = await repo.listPackages();
      expect(pkgs).toHaveLength(SITE_CONTENT_SEED.packages.length);

      errSpy.mockRestore();
    });

    it('reads directly from seed snapshot when CMS_CONTENT_ENABLED is false', async () => {
      const mockFetch = jest.fn();
      const repo = new SanityContentRepository({
        client: { fetch: mockFetch } as unknown as SanityClient,
        cmsEnabled: false,
        useNextCache: false,
      });

      const active = await repo.getActiveSite();
      expect(active.source).toBe('seed-fallback');
      expect(mockFetch).not.toHaveBeenCalled();
    });

    it('merges package, calendarEvent, faqItem and community collections into destination theme', async () => {
      const updatedPackages = SITE_CONTENT_SEED.packages.map(pkg =>
        pkg._id === 'package-anual'
          ? { ...pkg, name: 'Xperience Anual Atualizado' }
          : pkg._id === 'package-basico'
            ? { ...pkg, name: 'Pacote AGARRÃO VIP', priceInCents: 29900 }
            : pkg
      );

      const mockFetch = jest.fn(async (query: string) => {
        if (query === queries.SITE_SETTINGS_QUERY) {
          return {
            baseTripDate: '2027-01-23',
            isBaseTripSoldOut: false,
            activeDestination: {
              _id: 'destination-pedra-bela',
              slug: { current: 'pedra-bela' },
              isPublished: true,
            },
          };
        }
        if (query === queries.ALL_DESTINATIONS_QUERY) {
          return SITE_CONTENT_SEED.destinations;
        }
        if (query === queries.ALL_PACKAGES_QUERY) {
          return updatedPackages;
        }
        if (query === queries.ALL_CALENDAR_EVENTS_QUERY) {
          return [
            {
              destinationSlug: 'pedra-bela',
              day: '15',
              monthYear: 'FEV / 2027',
              status: 'Vagas Abertas',
              statusColor: 'forest',
              durationType: '1 Dia · Sábado',
              title: 'Saída Especial Carnaval',
              location: 'Pedra Bela - SP',
              distance: '110km de SP',
              features: ['Escalada guiada'],
              spots: '5 vagas restantes',
              spotsColor: 'forest',
              ctaText: 'Reservar',
              ctaHref: '#pacotes',
            },
          ];
        }
        if (query === queries.ALL_FAQ_ITEMS_QUERY) {
          return [
            {
              destinationSlug: 'pedra-bela',
              question: 'Pergunta vinda do Sanity FAQ?',
              answer: 'Sim, agora conectada diretamente.',
              isOpenByDefault: true,
            },
          ];
        }
        if (query === queries.COMMUNITY_DATA_QUERY) {
          return {
            instructors: SITE_CONTENT_SEED.instructors.map(i => ({
              ...i,
              name: 'Instrutor Sanity Atualizado',
            })),
            partners: SITE_CONTENT_SEED.partners,
            safetyProcedures: SITE_CONTENT_SEED.safetyProcedures,
            visitedLocations: SITE_CONTENT_SEED.visitedLocations.map(l => ({
              ...l,
              name: 'Local Sanity Atualizado',
            })),
          };
        }
        return null;
      });

      const repo = new SanityContentRepository({
        client: { fetch: mockFetch } as unknown as SanityClient,
        cmsEnabled: true,
        useNextCache: false,
      });

      const active = await repo.getActiveSite();
      expect(active.activeTheme.packagesSection?.annualCard?.title).toBe(
        'Xperience Anual Atualizado'
      );
      expect(active.activeTheme.packagesSection?.items[0].name).toBe('Pacote AGARRÃO VIP');
      expect(active.activeTheme.packagesSection?.items[0].price).toBe(299);
      expect(active.activeTheme.calendarSection?.items).toHaveLength(1);
      expect(active.activeTheme.calendarSection?.items[0].title).toBe('Saída Especial Carnaval');
      expect(active.activeTheme.faqSection?.items).toHaveLength(1);
      expect(active.activeTheme.faqSection?.items[0].question).toBe(
        'Pergunta vinda do Sanity FAQ?'
      );
      expect(active.activeTheme.communitySection?.instructors[0].name).toBe(
        'Instrutor Sanity Atualizado'
      );
      expect(active.activeTheme.communitySection?.locations[0].name).toBe(
        'Local Sanity Atualizado'
      );
    });
  });
});
