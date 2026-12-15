import type { SchemaTypeDefinition } from 'sanity';
import { visualThemeType } from './objects/visualTheme';
import { ctaLinkType, seoMetadataType } from './objects/commonObjects';
import { siteSettingsType } from './singletons/siteSettings';
import { destinationType } from './documents/destination';
import { packageType } from './documents/package';
import { calendarEventType, faqItemType } from './documents/calendarAndFaq';
import {
  instructorType,
  partnerType,
  safetyProcedureType,
  visitedLocationType,
} from './documents/communityDocs';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Objects
    visualThemeType,
    ctaLinkType,
    seoMetadataType,
    // Singleton
    siteSettingsType,
    // Documents
    destinationType,
    packageType,
    calendarEventType,
    faqItemType,
    instructorType,
    partnerType,
    safetyProcedureType,
    visitedLocationType,
  ],
};
