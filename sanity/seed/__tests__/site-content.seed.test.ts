import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { SITE_CONTENT_SEED } from '../site-content.seed';
import {
  getAllSeedDocuments,
  validateSeedSnapshot,
  type SanityAssetManifest,
} from '../seed.schema';
import assetsManifestRaw from '../assets-manifest.json';
import sanityInfrastructure from '../../sanity.infrastructure.json';
import { pedraBellaTheme } from '@/themes/configs/pedra-bela';
import { fazendaIpanemaTheme } from '@/themes/configs/fazenda-ipanema';
import {
  AVAILABLE_DATES,
  CONTACT_INFO,
  NAVIGATION_GROUPS,
  NAVIGATION_ITEMS,
  NEXT_EVENTS,
  PACKAGES,
} from '@/lib/constants';
import {
  CERTIFIED_INSTRUCTORS,
  PARTNERS,
  SAFETY_PROCEDURES,
  VISITED_LOCATIONS,
} from '@/lib/community-data';

const assetsManifest = assetsManifestRaw as SanityAssetManifest;

describe('Sanity Canonical Seed Snapshot (ADR 0004)', () => {
  it('passes full schema, reference, HEX color, and asset manifest validation', () => {
    const result = validateSeedSnapshot(SITE_CONTENT_SEED, assetsManifest);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(result.stats.totalDocuments).toBe(31);
    expect(result.stats.totalReferencesChecked).toBeGreaterThan(20);
    expect(result.stats.totalAssetPathsChecked).toBeGreaterThan(30);
  });

  it('orders seed documents so all references can be resolved deterministically', () => {
    const docs = getAllSeedDocuments(SITE_CONTENT_SEED);
    const ids = docs.map(d => d._id);
    expect(new Set(ids).size).toBe(docs.length);
    // Singleton siteSettings is emitted last after all referenced documents
    expect(docs[docs.length - 1]._id).toBe('siteSettings');
  });

  it('maintains 100% parity with global constants (siteSettings)', () => {
    const { siteSettings } = SITE_CONTENT_SEED;
    expect(siteSettings.activeDestination._ref).toBe('destination-pedra-bela');
    expect(siteSettings.baseTripDate).toBe(AVAILABLE_DATES.singleDateISO);
    expect(siteSettings.contactInfo).toEqual(CONTACT_INFO);
    expect(siteSettings.navigationItems).toEqual(NAVIGATION_ITEMS);
    expect(siteSettings.navigationGroups).toEqual(NAVIGATION_GROUPS);
    expect(siteSettings.nextEvents).toEqual(NEXT_EVENTS);
  });

  it('maintains 100% parity with Pedra Bela and Fazenda Ipanema destination themes', () => {
    const expectedThemes = [pedraBellaTheme, fazendaIpanemaTheme];
    expect(SITE_CONTENT_SEED.destinations).toHaveLength(expectedThemes.length);

    for (const expected of expectedThemes) {
      const seeded = SITE_CONTENT_SEED.destinations.find(d => d.slug.current === expected.id);
      expect(seeded).toBeDefined();
      expect(seeded?.name).toBe(expected.name);
      expect(seeded?.visual).toEqual(expected.visual);
      expect(seeded?.brand).toEqual(expected.brand);
      expect(seeded?.heroSection).toEqual(expected.heroSection);
      expect(seeded?.destinationSection).toEqual(expected.destinationSection);
      expect(seeded?.beginnerSection).toEqual(expected.beginnerSection);
      expect(seeded?.calendarSection).toEqual(expected.calendarSection);
      expect(seeded?.packagesSection).toEqual(expected.packagesSection);
      expect(seeded?.scheduleSection).toEqual(expected.scheduleSection);
      expect(seeded?.safetySection).toEqual(expected.safetySection);
      expect(seeded?.timelineSection).toEqual(expected.timelineSection);
      expect(seeded?.gallerySection).toEqual(expected.gallerySection);
      expect(seeded?.communitySection).toEqual(expected.communitySection);
      expect(seeded?.locationSection).toEqual(expected.locationSection);
      expect(seeded?.faqSection).toEqual(expected.faqSection);
      expect(seeded?.footerSection).toEqual(expected.footerSection);
      expect(seeded?.floatingCta).toEqual(expected.floatingCta);
      expect(seeded?.seo).toEqual(expected.seo);
      expect(seeded?.location).toEqual(expected.location);
    }
  });

  it('maintains 100% parity with PACKAGES and transactional commerceProductId links', () => {
    const livePackages = Object.values(PACKAGES);
    expect(SITE_CONTENT_SEED.packages).toHaveLength(livePackages.length);

    for (const livePkg of livePackages) {
      const seededPkg = SITE_CONTENT_SEED.packages.find(p => p.slug.current === livePkg.id);
      expect(seededPkg).toBeDefined();
      expect(seededPkg?.commerceProductId).toBe(livePkg.id);
      expect(seededPkg?.name).toBe(livePkg.name);
      expect(seededPkg?.priceInCents).toBe(livePkg.price);
      expect(seededPkg?.originalPriceInCents).toBe(livePkg.originalPrice);
      expect(seededPkg?.features).toEqual(livePkg.features);
      expect(seededPkg?.isQuotation).toBe(livePkg.isQuotation);
      expect(seededPkg?.disabled).toBe(livePkg.disabled);
    }
  });

  it('maintains 100% parity with community collections and FAQs', () => {
    expect(SITE_CONTENT_SEED.instructors).toHaveLength(CERTIFIED_INSTRUCTORS.length);
    expect(SITE_CONTENT_SEED.partners).toHaveLength(PARTNERS.length);
    expect(SITE_CONTENT_SEED.safetyProcedures).toHaveLength(SAFETY_PROCEDURES.length);
    expect(SITE_CONTENT_SEED.visitedLocations).toHaveLength(VISITED_LOCATIONS.length);

    const expectedFaqCount =
      (pedraBellaTheme.faqSection?.items.length || 0) +
      (fazendaIpanemaTheme.faqSection?.items.length || 0);
    expect(SITE_CONTENT_SEED.faqItems).toHaveLength(expectedFaqCount);

    const expectedEventCount =
      (pedraBellaTheme.calendarSection?.items.length || 0) +
      (fazendaIpanemaTheme.calendarSection?.items.length || 0);
    expect(SITE_CONTENT_SEED.calendarEvents).toHaveLength(expectedEventCount);
  });

  it('verifies every asset in assets-manifest.json exists on disk with matching SHA-1', () => {
    const publicDir = path.join(process.cwd(), 'public');
    expect(assetsManifest.assets.length).toBeGreaterThan(0);

    for (const asset of assetsManifest.assets) {
      const diskPath = path.join(publicDir, asset.localPath);
      expect(fs.existsSync(diskPath)).toBe(true);

      const buffer = fs.readFileSync(diskPath);
      expect(buffer.length).toBe(asset.bytes);

      const sha1 = crypto.createHash('sha1').update(buffer).digest('hex');
      expect(sha1).toBe(asset.sha1);
    }
  });

  it('declares Sanity-as-Code infrastructure with staging/production datasets, Vercel preview CORS, and zero static tokens', () => {
    expect(sanityInfrastructure.projectId).toBe('43m62r6e');
    const datasetNames = sanityInfrastructure.datasets.map(d => d.name);
    expect(datasetNames).toEqual(expect.arrayContaining(['production', 'staging']));
    expect(sanityInfrastructure.datasets.every(d => d.aclMode === 'public')).toBe(true);

    const origins = sanityInfrastructure.corsOrigins.map(c => c.origin);
    expect(origins).toEqual(
      expect.arrayContaining([
        'http://localhost:3000',
        'http://localhost:3333',
        'https://climb.xperiencehubs.com',
        'https://xperience-climb-*.vercel.app',
      ])
    );
    expect(sanityInfrastructure.authPolicy.staticApiTokens).toBe('none');
  });

  it('assigns deterministic unique _key to every object/reference item inside arrays', () => {
    const docsA = getAllSeedDocuments(SITE_CONTENT_SEED);
    const docsB = getAllSeedDocuments(SITE_CONTENT_SEED);
    expect(docsA).toEqual(docsB);

    const missingKeys: string[] = [];
    const duplicateKeys: string[] = [];

    function visit(value: unknown, currentPath: string) {
      if (Array.isArray(value)) {
        const seen = new Set<string>();
        value.forEach((item, idx) => {
          if (item && typeof item === 'object' && !Array.isArray(item)) {
            const key = (item as Record<string, unknown>)._key;
            if (typeof key !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(key)) {
              missingKeys.push(`${currentPath}[${idx}]`);
            } else if (seen.has(key)) {
              duplicateKeys.push(`${currentPath}[${idx}]:${key}`);
            } else {
              seen.add(key);
            }
          }
          visit(item, `${currentPath}[${idx}]`);
        });
        return;
      }
      if (value && typeof value === 'object') {
        for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
          visit(v, `${currentPath}.${k}`);
        }
      }
    }

    for (const doc of docsA) {
      visit(doc, doc._id);
    }

    expect(missingKeys).toEqual([]);
    expect(duplicateKeys).toEqual([]);
  });
});
