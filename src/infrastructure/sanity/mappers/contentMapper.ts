import type { ThemeConfig, VisualTheme } from '@/themes/types';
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
