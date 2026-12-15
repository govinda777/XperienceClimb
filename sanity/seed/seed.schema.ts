import crypto from 'crypto';
import type {
  ActivityInfo,
  BeginnerInfo,
  BeginnerSectionConfig,
  BrandConfig,
  CalendarItemConfig,
  CalendarSectionConfig,
  CommunityInfo,
  CommunitySectionConfig,
  ContentInfo,
  DestinationSectionConfig,
  FAQSectionConfig,
  FloatingCtaConfig,
  FooterConfig,
  GalleryInfo,
  GallerySectionConfig,
  GalleryVideoConfig,
  HeroConfig,
  LocationInfo,
  LocationSectionConfig,
  LogisticsInfo,
  PackagesSectionConfig,
  SafetySectionConfig,
  ScheduleSectionConfig,
  SEOInfo,
  TimelineEvent,
  TimelineSectionConfig,
  VisualTheme,
} from '@/themes/types';

export interface SanityReference {
  _type: 'reference';
  _ref: string;
}

export interface SanitySlug {
  _type: 'slug';
  current: string;
}

export interface SanityAssetManifestEntry {
  localPath: string;
  kind: 'image' | 'file';
  mimeType: string;
  bytes: number;
  sha1: string;
}

export interface SanityAssetManifest {
  schemaVersion: string;
  generatedAt: string;
  assets: SanityAssetManifestEntry[];
}

export interface SanitySiteSettingsDoc {
  _id: 'siteSettings';
  _type: 'siteSettings';
  activeDestination: SanityReference;
  baseTripDate: string; // YYYY-MM-DD
  isBaseTripSoldOut: boolean;
  contactInfo: {
    address: string;
    distance: string;
    phone: string;
    email: string;
    instagram: string;
  };
  navigationItems: Array<{
    id: string;
    label: string;
    icon: string;
    group: 'main' | 'services' | 'content' | 'location';
  }>;
  navigationGroups: Record<
    'main' | 'services' | 'content' | 'location',
    { label: string; items: string[] }
  >;
  nextEvents: Array<{
    date: string;
    location: string;
    isSecret: boolean;
  }>;
  featuredPackages: SanityReference[];
  communityInstructors: SanityReference[];
  communityPartners: SanityReference[];
  globalSafetyProcedures: SanityReference[];
  visitedLocations: SanityReference[];
  defaultSeo: {
    title: string;
    description: string;
    canonicalUrl: string;
    ogImage: string;
  };
}

export interface SanityDestinationDoc {
  _id: string;
  _type: 'destination';
  slug: SanitySlug;
  name: string;
  isPublished: boolean;
  visual: VisualTheme;
  brand: BrandConfig;
  heroSection: HeroConfig;
  destinationSection: DestinationSectionConfig;
  beginnerSection: BeginnerSectionConfig;
  calendarSection: CalendarSectionConfig;
  packagesSection: PackagesSectionConfig;
  scheduleSection: ScheduleSectionConfig;
  safetySection: SafetySectionConfig;
  timelineSection: TimelineSectionConfig;
  gallerySection: GallerySectionConfig;
  communitySection: CommunitySectionConfig;
  locationSection: LocationSectionConfig;
  faqSection: FAQSectionConfig;
  footerSection: FooterConfig;
  floatingCta: FloatingCtaConfig;
  // Dados estruturados de localização, logística, SEO e compatibilidade
  location: LocationInfo;
  content: ContentInfo;
  gallery: Omit<GalleryInfo, 'videos'> & { videos?: GalleryVideoConfig[] };
  activities: ActivityInfo[];
  logistics: LogisticsInfo;
  beginner: BeginnerInfo;
  timeline: TimelineEvent[];
  community: CommunityInfo;
  seo: SEOInfo;
  faqRefs: SanityReference[];
  calendarEventRefs: SanityReference[];
}

export type SanityPackageKind = 'singleTrip' | 'course' | 'corporate' | 'annual';

export interface SanityPackageDoc {
  _id: string;
  _type: 'package';
  slug: SanitySlug;
  commerceProductId: string;
  kind: SanityPackageKind;
  name: string;
  priceInCents: number;
  originalPriceInCents?: number;
  currency: 'BRL';
  description: string;
  features: string[];
  bonus: string[];
  shape: 'hexagon' | 'triangle' | 'circle';
  color: string;
  duration: string;
  maxParticipants: number;
  popular: boolean;
  requiresExperience: boolean;
  minAge?: number;
  cancellationPolicy?: string;
  disabled?: boolean;
  isQuotation?: boolean;
  displayOrder: number;
  singleTripDestination?: SanityReference;
}

export interface SanityCalendarEventDoc {
  _id: string;
  _type: 'calendarEvent';
  slug: SanitySlug;
  destination: SanityReference;
  eventDate: string; // YYYY-MM-DD
  day: string;
  monthYear: string;
  status: string;
  statusColor: CalendarItemConfig['statusColor'];
  ribbon?: string;
  durationType: string;
  title: string;
  location: string;
  distance: string;
  features: string[];
  spots: string;
  spotsColor: CalendarItemConfig['spotsColor'];
  ctaText: string;
  ctaHref: string;
  isExternal?: boolean;
  displayOrder: number;
}

export interface SanityInstructorDoc {
  _id: string;
  _type: 'instructor';
  slug: SanitySlug;
  name: string;
  photo: string;
  bio: string;
  certifications: Array<{
    id: string;
    name: string;
    organization: string;
    level: string;
    issueDate: string;
    expiryDate?: string;
    certificateNumber: string;
    isValid: boolean;
  }>;
  specialties: string[];
  experience: {
    yearsActive: number;
    totalClients: number;
    routesCompleted: number;
  };
  location: {
    city: string;
    state: string;
    operatingRadius: number;
  };
  contact: {
    email: string;
    phone: string;
    instagram?: string;
    whatsapp?: string;
  };
  priceRangeInCents: {
    min: number;
    max: number;
  };
  rating: {
    average: number;
    totalReviews: number;
  };
  languages: string[];
  isActive: boolean;
}

export interface SanityPartnerDoc {
  _id: string;
  _type: 'partner';
  slug: SanitySlug;
  name: string;
  description: string;
  logo: string;
  website?: string;
  category: string;
  location: {
    city: string;
    state: string;
  };
  contact: {
    email?: string;
    phone?: string;
    instagram?: string;
  };
  services: string[];
  isActive: boolean;
}

export interface SanitySafetyProcedureDoc {
  _id: string;
  _type: 'safetyProcedure';
  slug: SanitySlug;
  title: string;
  category: string;
  priority: string;
  description: string;
  steps: Array<{
    order: number;
    title: string;
    description: string;
    timeRequired: number;
    isOptional: boolean;
    visualAid?: string;
  }>;
  equipment: Array<{
    name: string;
    isRequired: boolean;
    quantity: number;
    specifications: string;
    checkpoints: string[];
  }>;
  warnings: string[];
  emergencyContacts: Array<{
    name: string;
    role: string;
    phone: string;
    isAvailable24h: boolean;
    location?: string;
  }>;
  version: string;
  lastUpdated: string;
  isActive: boolean;
}

export interface SanityVisitedLocationDoc {
  _id: string;
  _type: 'visitedLocation';
  slug: SanitySlug;
  destinationRef?: SanityReference;
  name: string;
  state: string;
  city: string;
  region: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  description: string;
  images: Array<{
    url: string;
    caption: string;
    category: string;
    photographer?: string;
    takenAt?: string;
  }>;
  routes: Array<{
    name: string;
    grade: string;
    type: string;
    length: number;
    pitches: number;
    description: string;
    isRecommended: boolean;
    firstAscent?: {
      climber: string;
      date: string;
    };
  }>;
  facilities: Array<{
    name: string;
    type: string;
    isAvailable: boolean;
    description: string;
    cost?: number;
  }>;
  access: {
    difficulty: string;
    duration: number;
    distance: number;
    description: string;
    requirements: string[];
    restrictions: string[];
    parkingInfo?: string;
    publicTransport?: string;
  };
  bestSeason: string[];
  difficulty: {
    min: string;
    max: string;
  };
  popularity: number;
  lastVisited: string;
  visitCount: number;
  isActive: boolean;
}

export interface SanityFaqItemDoc {
  _id: string;
  _type: 'faqItem';
  destination: SanityReference;
  question: string;
  answer: string;
  isOpenByDefault?: boolean;
  order: number;
}

export type SanitySeedDocument =
  | SanitySiteSettingsDoc
  | SanityDestinationDoc
  | SanityPackageDoc
  | SanityCalendarEventDoc
  | SanityInstructorDoc
  | SanityPartnerDoc
  | SanitySafetyProcedureDoc
  | SanityVisitedLocationDoc
  | SanityFaqItemDoc;

export interface SanitySeedSnapshot {
  schemaVersion: string;
  snapshotDate: string;
  sourceCommitNote: string;
  siteSettings: SanitySiteSettingsDoc;
  destinations: SanityDestinationDoc[];
  packages: SanityPackageDoc[];
  calendarEvents: SanityCalendarEventDoc[];
  instructors: SanityInstructorDoc[];
  partners: SanityPartnerDoc[];
  safetyProcedures: SanitySafetyProcedureDoc[];
  visitedLocations: SanityVisitedLocationDoc[];
  faqItems: SanityFaqItemDoc[];
}

export interface SeedValidationResult {
  valid: boolean;
  errors: string[];
  stats: {
    totalDocuments: number;
    totalReferencesChecked: number;
    totalAssetPathsChecked: number;
  };
}

const HEX_COLOR_REGEX = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const LOCAL_ASSET_REGEX = /^\/(images|assets)\//;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function buildDeterministicSanityKey(
  path: string,
  index: number,
  item: Record<string, unknown>
): string {
  const hash = crypto
    .createHash('sha1')
    .update(`${path}[${index}]:${JSON.stringify(item)}`)
    .digest('hex')
    .slice(0, 12);
  return `k_${hash}`;
}

/**
 * Recursively ensures every object/reference item inside any array in a Sanity
 * document has a deterministic `_key` so Sanity Studio can edit lists without
 * "Missing keys" errors.
 */
export function ensureSanityArrayKeys<T>(value: T, path = 'doc'): T {
  if (Array.isArray(value)) {
    return value.map((item, idx) => {
      if (isPlainObject(item)) {
        const normalized = ensureSanityArrayKeys(item, `${path}[${idx}]`) as Record<
          string,
          unknown
        >;
        if (typeof normalized._key !== 'string' || normalized._key.trim().length === 0) {
          normalized._key = buildDeterministicSanityKey(path, idx, normalized);
        }
        return normalized;
      }
      return ensureSanityArrayKeys(item, `${path}[${idx}]`);
    }) as unknown as T;
  }

  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = ensureSanityArrayKeys(v, `${path}.${k}`);
    }
    return out as T;
  }

  return value;
}

export function getAllSeedDocuments(snapshot: SanitySeedSnapshot): SanitySeedDocument[] {
  // Ordered so referenced documents are created before documents referencing them
  const rawDocs: SanitySeedDocument[] = [
    ...snapshot.instructors,
    ...snapshot.partners,
    ...snapshot.safetyProcedures,
    ...snapshot.faqItems,
    ...snapshot.calendarEvents,
    ...snapshot.destinations,
    ...snapshot.visitedLocations,
    ...snapshot.packages,
    snapshot.siteSettings,
  ];
  return rawDocs.map(doc => ensureSanityArrayKeys(doc, doc._id || doc._type));
}

function collectReferences(
  value: unknown,
  path: string,
  out: Array<{ path: string; ref: string }>
) {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) {
    value.forEach((item, idx) => collectReferences(item, `${path}[${idx}]`, out));
    return;
  }
  const obj = value as Record<string, unknown>;
  if (obj._type === 'reference' && typeof obj._ref === 'string') {
    out.push({ path, ref: obj._ref });
    return;
  }
  for (const [key, nested] of Object.entries(obj)) {
    collectReferences(nested, `${path}.${key}`, out);
  }
}

function collectLocalAssets(
  value: unknown,
  path: string,
  out: Array<{ path: string; assetPath: string }>
) {
  if (typeof value === 'string') {
    if (LOCAL_ASSET_REGEX.test(value)) {
      out.push({ path, assetPath: value });
    }
    return;
  }
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) {
    value.forEach((item, idx) => collectLocalAssets(item, `${path}[${idx}]`, out));
    return;
  }
  for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
    collectLocalAssets(nested, `${path}.${key}`, out);
  }
}

export function validateSeedSnapshot(
  snapshot: SanitySeedSnapshot,
  manifest?: SanityAssetManifest
): SeedValidationResult {
  const errors: string[] = [];
  const allDocs = getAllSeedDocuments(snapshot);
  const idSet = new Set<string>();

  for (const doc of allDocs) {
    if (!doc._id || typeof doc._id !== 'string') {
      errors.push(`Document of type "${doc._type}" is missing a valid _id.`);
      continue;
    }
    if (idSet.has(doc._id)) {
      errors.push(`Duplicate document _id detected: "${doc._id}".`);
    }
    idSet.add(doc._id);
  }

  // Validate siteSettings
  if (!ISO_DATE_REGEX.test(snapshot.siteSettings.baseTripDate)) {
    errors.push(
      `siteSettings.baseTripDate must match YYYY-MM-DD, got "${snapshot.siteSettings.baseTripDate}".`
    );
  }

  const activeDest = snapshot.destinations.find(
    d => d._id === snapshot.siteSettings.activeDestination._ref
  );
  if (!activeDest) {
    errors.push(
      `siteSettings.activeDestination ("${snapshot.siteSettings.activeDestination._ref}") does not match any destination.`
    );
  } else if (!activeDest.isPublished) {
    errors.push(`siteSettings.activeDestination ("${activeDest._id}") must be published.`);
  }

  // Validate destinations
  const destinationSlugs = new Set<string>();
  for (const dest of snapshot.destinations) {
    if (!dest.slug?.current) {
      errors.push(`Destination "${dest._id}" is missing slug.current.`);
    } else if (destinationSlugs.has(dest.slug.current)) {
      errors.push(`Duplicate destination slug: "${dest.slug.current}".`);
    } else {
      destinationSlugs.add(dest.slug.current);
    }

    const hexFields: Array<keyof VisualTheme> = [
      'primaryColor',
      'primaryColorHover',
      'primaryColorActive',
      'accentColor',
      'backgroundColor',
      'surfaceColor',
      'textColor',
      'textSecondaryColor',
      'borderColor',
      'gradientFrom',
      'gradientTo',
      'cardBackground',
    ];
    for (const field of hexFields) {
      const color = dest.visual[field];
      if (!HEX_COLOR_REGEX.test(color)) {
        errors.push(
          `Destination "${dest._id}" visual.${field} is not a valid HEX color: "${color}".`
        );
      }
    }

    if (!dest.seo.title || !dest.seo.description) {
      errors.push(`Destination "${dest._id}" must have seo.title and seo.description.`);
    }

    dest.gallerySection.images.forEach((img, idx) => {
      if (!img.alt?.trim()) {
        errors.push(`Destination "${dest._id}" gallerySection.images[${idx}] is missing alt text.`);
      }
    });
  }

  // Validate packages
  const packageSlugs = new Set<string>();
  for (const pkg of snapshot.packages) {
    if (!pkg.commerceProductId?.trim()) {
      errors.push(`Package "${pkg._id}" is missing required commerceProductId.`);
    }
    if (!pkg.slug?.current) {
      errors.push(`Package "${pkg._id}" is missing slug.current.`);
    } else if (packageSlugs.has(pkg.slug.current)) {
      errors.push(`Duplicate package slug: "${pkg.slug.current}".`);
    } else {
      packageSlugs.add(pkg.slug.current);
    }
    if (!pkg.isQuotation && (!Number.isInteger(pkg.priceInCents) || pkg.priceInCents <= 0)) {
      errors.push(
        `Package "${pkg._id}" must have positive integer priceInCents when isQuotation is false.`
      );
    }
  }

  // Validate calendar events dates
  for (const ev of snapshot.calendarEvents) {
    if (!ISO_DATE_REGEX.test(ev.eventDate)) {
      errors.push(
        `CalendarEvent "${ev._id}" eventDate must match YYYY-MM-DD, got "${ev.eventDate}".`
      );
    }
  }

  // Validate all internal references resolve
  const refs: Array<{ path: string; ref: string }> = [];
  collectReferences(snapshot, 'snapshot', refs);
  for (const { path, ref } of refs) {
    if (!idSet.has(ref)) {
      errors.push(`Broken reference at ${path}: target "${ref}" does not exist in snapshot.`);
    }
  }

  // Validate all local asset paths exist in manifest (when manifest is provided)
  const assetRefs: Array<{ path: string; assetPath: string }> = [];
  collectLocalAssets(snapshot, 'snapshot', assetRefs);
  if (manifest) {
    const manifestPaths = new Set(manifest.assets.map(a => a.localPath));
    for (const { path, assetPath } of assetRefs) {
      if (!manifestPaths.has(assetPath)) {
        errors.push(
          `Unregistered asset path at ${path}: "${assetPath}" is missing from assets-manifest.json.`
        );
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    stats: {
      totalDocuments: allDocs.length,
      totalReferencesChecked: refs.length,
      totalAssetPathsChecked: assetRefs.length,
    },
  };
}
