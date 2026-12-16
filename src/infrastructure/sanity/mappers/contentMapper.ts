import type {
  CalendarItemConfig,
  FAQItem,
  InstructorConfig,
  ThemeConfig,
  VisitedLocationConfig,
  VisualTheme,
} from '@/themes/types';
import type { PackageType } from '@/types';
import type {
  CertifiedInstructor,
  CommunityData,
  Partner,
  SafetyProcedure,
  VisitedLocation,
} from '@/core/entities/Community';
import type {
  SanityDestinationDoc,
  SanityInstructorDoc,
  SanityPackageDoc,
  SanityPartnerDoc,
  SanitySafetyProcedureDoc,
  SanityVisitedLocationDoc,
} from '../../../../sanity/seed/seed.schema';

const HEX_COLOR_REGEX = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/;

const REQUIRED_VISUAL_HEX_FIELDS: Array<keyof VisualTheme> = [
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

export function isValidVisualTheme(
  visual: Partial<VisualTheme> | undefined | null
): visual is VisualTheme {
  if (!visual) return false;
  for (const field of REQUIRED_VISUAL_HEX_FIELDS) {
    const val = visual[field];
    if (typeof val !== 'string' || !HEX_COLOR_REGEX.test(val)) {
      return false;
    }
  }
  return typeof visual.heroOverlay === 'string' && visual.heroOverlay.trim().length > 0;
}

export function mapSanityDestinationToThemeConfig(
  doc: Partial<SanityDestinationDoc> | null | undefined
): ThemeConfig | null {
  if (!doc || !doc.slug?.current || !doc.name) {
    return null;
  }

  if (!isValidVisualTheme(doc.visual)) {
    return null;
  }

  if (!doc.location || !doc.content || !doc.seo || !doc.logistics || !doc.beginner) {
    return null;
  }

  return {
    id: doc.slug.current,
    name: doc.name,
    location: doc.location,
    content: doc.content,
    gallery: {
      images: doc.gallery?.images || [],
      categories: doc.gallery?.categories || {},
      videos: doc.gallery?.videos,
    },
    activities: doc.activities || [],
    logistics: doc.logistics,
    community: doc.community || {
      localPartners: [],
      localInstructors: [],
      specificSafetyProcedures: [],
    },
    seo: doc.seo,
    beginner: doc.beginner,
    timeline: doc.timeline || [],
    visual: doc.visual,
    brand: doc.brand,
    heroSection: doc.heroSection,
    destinationSection: doc.destinationSection,
    beginnerSection: doc.beginnerSection,
    calendarSection: doc.calendarSection,
    packagesSection: doc.packagesSection,
    scheduleSection: doc.scheduleSection,
    safetySection: doc.safetySection,
    timelineSection: doc.timelineSection,
    gallerySection: doc.gallerySection,
    communitySection: doc.communitySection,
    locationSection: doc.locationSection,
    faqSection: doc.faqSection,
    footerSection: doc.footerSection,
    floatingCta: doc.floatingCta,
  };
}

export function mapSanityPackageToPackageType(doc: SanityPackageDoc): PackageType {
  return {
    id: doc.slug?.current || doc.commerceProductId,
    name: doc.name,
    price: doc.priceInCents,
    ...(doc.originalPriceInCents !== undefined ? { originalPrice: doc.originalPriceInCents } : {}),
    description: doc.description,
    features: doc.features || [],
    bonus: doc.bonus || [],
    shape: doc.shape || 'hexagon',
    color: doc.color || 'climb-300',
    duration: doc.duration,
    maxParticipants: doc.maxParticipants,
    popular: Boolean(doc.popular),
    requiresExperience: Boolean(doc.requiresExperience),
    ...(doc.minAge !== undefined ? { minAge: doc.minAge } : {}),
    ...(doc.cancellationPolicy !== undefined ? { cancellationPolicy: doc.cancellationPolicy } : {}),
    ...(doc.disabled !== undefined ? { disabled: doc.disabled } : {}),
    ...(doc.isQuotation !== undefined ? { isQuotation: doc.isQuotation } : {}),
  };
}

export function mapSanityPartnerToEntity(doc: SanityPartnerDoc): Partner {
  return {
    id: doc.slug?.current || doc._id.replace(/^partner-/, ''),
    name: doc.name,
    description: doc.description,
    logo: doc.logo,
    ...(doc.website ? { website: doc.website } : {}),
    category: doc.category as Partner['category'],
    location: doc.location,
    contact: doc.contact,
    services: doc.services || [],
    isActive: doc.isActive,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-12-01'),
  };
}

export function mapSanityInstructorToEntity(doc: SanityInstructorDoc): CertifiedInstructor {
  return {
    id: doc.slug?.current || doc._id.replace(/^instructor-/, ''),
    name: doc.name,
    photo: doc.photo,
    bio: doc.bio,
    certifications: (doc.certifications || []).map(cert => ({
      id: cert.id,
      name: cert.name,
      organization: cert.organization,
      level: cert.level as CertifiedInstructor['certifications'][number]['level'],
      issueDate: new Date(cert.issueDate),
      ...(cert.expiryDate ? { expiryDate: new Date(cert.expiryDate) } : {}),
      certificateNumber: cert.certificateNumber,
      isValid: cert.isValid,
    })),
    specialties: doc.specialties as CertifiedInstructor['specialties'],
    experience: doc.experience,
    location: doc.location,
    contact: doc.contact,
    availability: {
      isActive: doc.isActive,
      schedule: {
        monday: { isAvailable: false, periods: [] },
        tuesday: { isAvailable: false, periods: [] },
        wednesday: { isAvailable: false, periods: [] },
        thursday: { isAvailable: false, periods: [] },
        friday: { isAvailable: false, periods: [] },
        saturday: { isAvailable: true, periods: [{ start: '06:00', end: '18:00' }] },
        sunday: { isAvailable: true, periods: [{ start: '06:00', end: '18:00' }] },
      },
      priceRange: doc.priceRangeInCents,
    },
    rating: doc.rating,
    languages: doc.languages || [],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-12-01'),
  };
}

export function mapSanitySafetyProcedureToEntity(doc: SanitySafetyProcedureDoc): SafetyProcedure {
  return {
    id: doc.slug?.current || doc._id.replace(/^safety-/, ''),
    title: doc.title,
    category: doc.category as SafetyProcedure['category'],
    priority: doc.priority as SafetyProcedure['priority'],
    description: doc.description,
    steps: doc.steps || [],
    equipment: doc.equipment || [],
    warnings: doc.warnings || [],
    emergencyContacts: doc.emergencyContacts || [],
    lastUpdated: new Date(doc.lastUpdated),
    version: doc.version,
    isActive: doc.isActive,
  };
}

export function mapSanityVisitedLocationToEntity(doc: SanityVisitedLocationDoc): VisitedLocation {
  return {
    id: doc.slug?.current || doc._id.replace(/^visited-/, ''),
    name: doc.name,
    state: doc.state,
    city: doc.city,
    region: doc.region as VisitedLocation['region'],
    coordinates: doc.coordinates,
    description: doc.description,
    images: (doc.images || []).map(img => ({
      url: img.url,
      caption: img.caption,
      category: img.category as VisitedLocation['images'][number]['category'],
      ...(img.photographer ? { photographer: img.photographer } : {}),
      takenAt: img.takenAt ? new Date(img.takenAt) : new Date('2024-01-01'),
    })),
    routes: (doc.routes || []).map(r => ({
      name: r.name,
      grade: r.grade as VisitedLocation['routes'][number]['grade'],
      type: r.type as VisitedLocation['routes'][number]['type'],
      length: r.length,
      pitches: r.pitches,
      description: r.description,
      isRecommended: r.isRecommended,
      ...(r.firstAscent
        ? {
            firstAscent: {
              climber: r.firstAscent.climber,
              date: new Date(r.firstAscent.date),
            },
          }
        : {}),
    })),
    facilities: (doc.facilities || []).map(f => ({
      ...f,
      type: f.type as VisitedLocation['facilities'][number]['type'],
    })),
    access: doc.access as VisitedLocation['access'],
    bestSeason: doc.bestSeason as VisitedLocation['bestSeason'],
    difficulty: doc.difficulty as VisitedLocation['difficulty'],
    popularity: doc.popularity,
    lastVisited: new Date(doc.lastVisited),
    visitCount: doc.visitCount,
    isActive: doc.isActive,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-12-01'),
  };
}

export function buildCommunityData(raw: {
  instructors: SanityInstructorDoc[];
  partners: SanityPartnerDoc[];
  safetyProcedures: SanitySafetyProcedureDoc[];
  visitedLocations: SanityVisitedLocationDoc[];
}): CommunityData {
  const partners = raw.partners.map(mapSanityPartnerToEntity);
  const instructors = raw.instructors.map(mapSanityInstructorToEntity);
  const safetyProcedures = raw.safetyProcedures.map(mapSanitySafetyProcedureToEntity);
  const visitedLocations = raw.visitedLocations.map(mapSanityVisitedLocationToEntity);

  return {
    partners,
    instructors,
    safetyProcedures,
    visitedLocations,
    statistics: {
      totalPartners: partners.length,
      totalInstructors: instructors.length,
      totalProcedures: safetyProcedures.length,
      totalLocations: visitedLocations.length,
      locationsByState: visitedLocations.reduce(
        (acc, location) => {
          acc[location.state] = (acc[location.state] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      ),
      instructorsByState: instructors.reduce(
        (acc, instructor) => {
          acc[instructor.location.state] = (acc[instructor.location.state] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      ),
      partnersByCategory: partners.reduce(
        (acc, partner) => {
          acc[partner.category] = (acc[partner.category] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      ),
      lastUpdated: new Date(),
    },
  };
}

export interface SanityCalendarEventQueryRow {
  destinationSlug?: string | null;
  day: string;
  monthYear: string;
  status: string;
  statusColor: CalendarItemConfig['statusColor'];
  ribbon?: string;
  durationType: string;
  title: string;
  location: string;
  distance: string;
  features?: string[];
  spots: string;
  spotsColor: CalendarItemConfig['spotsColor'];
  ctaText: string;
  ctaHref: string;
  isExternal?: boolean;
}

export interface SanityFaqItemQueryRow {
  destinationSlug?: string | null;
  question: string;
  answer: string;
  isOpenByDefault?: boolean;
}

const PACKAGE_SLUG_BY_CARD_ID: Record<string, string> = {
  agarrao: 'basico',
  crux: 'intermediario',
  'alma-vertical': 'avancado',
};

function formatBrlFromCents(cents: number): string {
  const reais = Math.round(cents / 100);
  return `R$ ${reais.toLocaleString('pt-BR')},00`;
}

export function mergePackagesIntoTheme(theme: ThemeConfig, packages: PackageType[]): ThemeConfig {
  if (!theme.packagesSection || packages.length === 0) {
    return theme;
  }

  const packageBySlug = new Map(packages.map(pkg => [pkg.id, pkg]));

  const updatedItems = theme.packagesSection.items.map(item => {
    const pkgSlug = PACKAGE_SLUG_BY_CARD_ID[item.id] ?? item.id;
    const pkg = packageBySlug.get(pkgSlug);
    if (!pkg) return item;

    const priceInReais = pkg.price > 0 ? Math.round(pkg.price / 100) : item.price;
    const originalPriceInReais =
      pkg.originalPrice !== undefined && pkg.originalPrice > 0
        ? Math.round(pkg.originalPrice / 100)
        : item.originalPrice;

    return {
      ...item,
      name: pkg.name || item.name,
      description: pkg.description || item.description,
      duration: pkg.duration || item.duration,
      features: pkg.features?.length ? pkg.features : item.features,
      bonus: pkg.bonus?.length ? pkg.bonus : item.bonus,
      disabled: pkg.disabled ?? item.disabled,
      ...(priceInReais !== undefined
        ? { price: priceInReais, priceFormatted: formatBrlFromCents(pkg.price) }
        : {}),
      ...(originalPriceInReais !== undefined && pkg.originalPrice
        ? {
            originalPrice: originalPriceInReais,
            originalPriceFormatted: formatBrlFromCents(pkg.originalPrice),
          }
        : {}),
    };
  });

  const corporatePkg = packageBySlug.get('corporativo');
  const updatedCorporateCard =
    theme.packagesSection.corporateCard && corporatePkg
      ? {
          ...theme.packagesSection.corporateCard,
          title: corporatePkg.name || theme.packagesSection.corporateCard.title,
          description: corporatePkg.description || theme.packagesSection.corporateCard.description,
          duration: corporatePkg.duration || theme.packagesSection.corporateCard.duration,
          features: corporatePkg.features?.length
            ? corporatePkg.features
            : theme.packagesSection.corporateCard.features,
          bonus: corporatePkg.bonus?.length
            ? corporatePkg.bonus
            : theme.packagesSection.corporateCard.bonus,
        }
      : theme.packagesSection.corporateCard;

  const annualPkg = packageBySlug.get('anual');
  const updatedAnnualCard =
    theme.packagesSection.annualCard && annualPkg
      ? {
          ...theme.packagesSection.annualCard,
          title: annualPkg.name || theme.packagesSection.annualCard.title,
          description: annualPkg.description || theme.packagesSection.annualCard.description,
          duration: annualPkg.duration || theme.packagesSection.annualCard.duration,
          features: annualPkg.features?.length
            ? annualPkg.features
            : theme.packagesSection.annualCard.features,
          bonus: annualPkg.bonus?.length ? annualPkg.bonus : theme.packagesSection.annualCard.bonus,
        }
      : theme.packagesSection.annualCard;

  return {
    ...theme,
    packagesSection: {
      ...theme.packagesSection,
      items: updatedItems,
      corporateCard: updatedCorporateCard,
      annualCard: updatedAnnualCard,
    },
  };
}

export function mergeCalendarEventsIntoTheme(
  theme: ThemeConfig,
  events: SanityCalendarEventQueryRow[]
): ThemeConfig {
  if (!theme.calendarSection || events.length === 0) {
    return theme;
  }

  const matchingEvents = events.filter(ev => ev.destinationSlug === theme.id);
  if (matchingEvents.length === 0) {
    return theme;
  }

  const items: CalendarItemConfig[] = matchingEvents.map(ev => ({
    day: ev.day,
    monthYear: ev.monthYear,
    status: ev.status,
    statusColor: ev.statusColor || 'forest',
    ...(ev.ribbon ? { ribbon: ev.ribbon } : {}),
    durationType: ev.durationType,
    title: ev.title,
    location: ev.location,
    distance: ev.distance,
    features: ev.features || [],
    spots: ev.spots,
    spotsColor: ev.spotsColor || 'forest',
    ctaText: ev.ctaText,
    ctaHref: ev.ctaHref,
    ...(ev.isExternal !== undefined ? { isExternal: ev.isExternal } : {}),
  }));

  return {
    ...theme,
    calendarSection: {
      ...theme.calendarSection,
      items,
    },
  };
}

export function mergeFaqItemsIntoTheme(
  theme: ThemeConfig,
  faqItems: SanityFaqItemQueryRow[]
): ThemeConfig {
  if (!theme.faqSection || faqItems.length === 0) {
    return theme;
  }

  const matchingItems = faqItems.filter(item => item.destinationSlug === theme.id);
  if (matchingItems.length === 0) {
    return theme;
  }

  const items: FAQItem[] = matchingItems.map(item => ({
    question: item.question,
    answer: item.answer,
    ...(item.isOpenByDefault !== undefined ? { isOpenByDefault: item.isOpenByDefault } : {}),
  }));

  return {
    ...theme,
    faqSection: {
      ...theme.faqSection,
      items,
    },
  };
}

export function mergeCommunityIntoTheme(theme: ThemeConfig, community: CommunityData): ThemeConfig {
  if (!theme.communitySection) {
    return theme;
  }

  const instructors: InstructorConfig[] =
    community.instructors.length > 0
      ? community.instructors.map(inst => ({
          name: inst.name,
          photo: inst.photo,
          rating: inst.rating?.average
            ? `${inst.rating.average.toFixed(1)} (${inst.rating.totalReviews})`
            : '5.0',
          location: `${inst.location.city}, ${inst.location.state}`,
          experience: `${inst.experience.yearsActive} anos`,
          clients: `${inst.experience.totalClients}+ clientes`,
          bio: inst.bio,
          specialties: inst.specialties,
          certifications: inst.certifications.map(c => c.name),
          priceRange: `R$ ${Math.round(inst.availability.priceRange.min / 100)} - R$ ${Math.round(
            inst.availability.priceRange.max / 100
          )}`,
          whatsapp: inst.contact.whatsapp || '',
          instagram: inst.contact.instagram || '',
        }))
      : theme.communitySection.instructors;

  const locations: VisitedLocationConfig[] =
    community.visitedLocations.length > 0
      ? community.visitedLocations.map(loc => ({
          name: loc.name,
          location: `${loc.city}, ${loc.state}`,
          difficulty: `${loc.difficulty.min} - ${loc.difficulty.max}`,
          description: loc.description,
          highlights: loc.routes?.map(r => r.name).join(', ') || loc.description,
          image: loc.images?.[0]?.url || '/images/themes/pedra-bela/pedra-bela-1.jpg',
        }))
      : theme.communitySection.locations;

  return {
    ...theme,
    communitySection: {
      ...theme.communitySection,
      stats: {
        instructorsCount: instructors.length,
        locationsCount: locations.length,
      },
      instructors,
      locations,
    },
  };
}

export function mergeCollectionsIntoTheme(
  theme: ThemeConfig,
  collections: {
    packages?: PackageType[];
    calendarEvents?: SanityCalendarEventQueryRow[];
    faqItems?: SanityFaqItemQueryRow[];
    community?: CommunityData | null;
  }
): ThemeConfig {
  let merged = theme;
  if (collections.packages?.length) {
    merged = mergePackagesIntoTheme(merged, collections.packages);
  }
  if (collections.calendarEvents?.length) {
    merged = mergeCalendarEventsIntoTheme(merged, collections.calendarEvents);
  }
  if (collections.faqItems?.length) {
    merged = mergeFaqItemsIntoTheme(merged, collections.faqItems);
  }
  if (collections.community) {
    merged = mergeCommunityIntoTheme(merged, collections.community);
  }
  return merged;
}
