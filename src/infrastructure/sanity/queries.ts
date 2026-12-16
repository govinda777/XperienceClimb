/**
 * Explicit GROQ queries (published documents only, never drafts.**).
 * Never use `...` spread projections on public queries.
 */

const DESTINATION_PROJECTION = `{
  _id,
  _type,
  slug,
  name,
  isPublished,
  visual,
  brand,
  heroSection,
  destinationSection,
  beginnerSection,
  calendarSection,
  packagesSection,
  scheduleSection,
  safetySection,
  timelineSection,
  gallerySection,
  communitySection,
  locationSection,
  faqSection,
  footerSection,
  floatingCta,
  location,
  content,
  gallery,
  activities,
  logistics,
  beginner,
  timeline,
  community,
  seo
}`;

export const SITE_SETTINGS_QUERY = `
*[_type == "siteSettings" && _id == "siteSettings" && !(_id in path("drafts.**"))][0] {
  _id,
  _type,
  baseTripDate,
  isBaseTripSoldOut,
  contactInfo,
  navigationItems,
  navigationGroups,
  nextEvents,
  defaultSeo,
  "activeDestination": activeDestination-> {
    _id,
    slug,
    isPublished
  }
}
`;

export const ALL_DESTINATIONS_QUERY = `
*[_type == "destination" && isPublished == true && !(_id in path("drafts.**"))] | order(name desc) ${DESTINATION_PROJECTION}
`;

export const DESTINATION_BY_SLUG_QUERY = `
*[_type == "destination" && slug.current == $slug && isPublished == true && !(_id in path("drafts.**"))][0] ${DESTINATION_PROJECTION}
`;

export const DESTINATION_SUMMARIES_QUERY = `
*[_type == "destination" && isPublished == true && !(_id in path("drafts.**"))] | order(name desc) {
  "id": slug.current,
  "slug": slug.current,
  name,
  isPublished
}
`;

export const ALL_PACKAGES_QUERY = `
*[_type == "package" && !(_id in path("drafts.**"))] | order(displayOrder asc) {
  _id,
  _type,
  slug,
  commerceProductId,
  kind,
  name,
  priceInCents,
  originalPriceInCents,
  currency,
  description,
  features,
  bonus,
  shape,
  color,
  duration,
  maxParticipants,
  popular,
  requiresExperience,
  minAge,
  cancellationPolicy,
  disabled,
  isQuotation,
  displayOrder
}
`;

export const COMMUNITY_DATA_QUERY = `{
  "instructors": *[_type == "instructor" && isActive == true && !(_id in path("drafts.**"))] {
    _id,
    slug,
    name,
    photo,
    bio,
    certifications,
    specialties,
    experience,
    location,
    contact,
    priceRangeInCents,
    rating,
    languages,
    isActive
  },
  "partners": *[_type == "partner" && isActive == true && !(_id in path("drafts.**"))] {
    _id,
    slug,
    name,
    description,
    logo,
    website,
    category,
    location,
    contact,
    services,
    isActive
  },
  "safetyProcedures": *[_type == "safetyProcedure" && isActive == true && !(_id in path("drafts.**"))] {
    _id,
    slug,
    title,
    category,
    priority,
    description,
    steps,
    equipment,
    warnings,
    emergencyContacts,
    version,
    lastUpdated,
    isActive
  },
  "visitedLocations": *[_type == "visitedLocation" && isActive == true && !(_id in path("drafts.**"))] {
    _id,
    slug,
    name,
    state,
    city,
    region,
    coordinates,
    description,
    images,
    routes,
    facilities,
    access,
    bestSeason,
    difficulty,
    popularity,
    lastVisited,
    visitCount,
    isActive
  }
}`;

export const ALL_CALENDAR_EVENTS_QUERY = `
*[_type == "calendarEvent" && !(_id in path("drafts.**"))] | order(displayOrder asc, eventDate asc) {
  _id,
  _type,
  slug,
  "destinationSlug": destination->slug.current,
  eventDate,
  day,
  monthYear,
  status,
  statusColor,
  ribbon,
  durationType,
  title,
  location,
  distance,
  features,
  spots,
  spotsColor,
  ctaText,
  ctaHref,
  isExternal,
  displayOrder
}
`;

export const ALL_FAQ_ITEMS_QUERY = `
*[_type == "faqItem" && !(_id in path("drafts.**"))] | order(order asc) {
  _id,
  _type,
  "destinationSlug": destination->slug.current,
  question,
  answer,
  isOpenByDefault,
  order
}
`;
