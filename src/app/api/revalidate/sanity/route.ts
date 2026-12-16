import crypto from 'crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { SANITY_CACHE_TAGS } from '@/infrastructure/repositories/SanityContentRepository';

const ALLOWED_SANITY_TYPES = new Set([
  'siteSettings',
  'destination',
  'package',
  'calendarEvent',
  'instructor',
  'partner',
  'safetyProcedure',
  'visitedLocation',
  'faqItem',
]);

interface SanityWebhookPayload {
  _type?: unknown;
  _id?: unknown;
  slug?: unknown;
}

function timingSafeBearerMatch(authHeader: string | null, expectedSecret: string): boolean {
  if (!authHeader || !expectedSecret) return false;
  const prefix = 'Bearer ';
  if (!authHeader.startsWith(prefix)) return false;

  const provided = authHeader.slice(prefix.length).trim();
  if (!provided) return false;

  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expectedSecret, 'utf8');
  if (a.length !== b.length) return false;

  return crypto.timingSafeEqual(a, b);
}

function resolveRevalidationTags(type: string, slug?: string): string[] {
  switch (type) {
    case 'siteSettings':
      return [
        SANITY_CACHE_TAGS.siteSettings,
        SANITY_CACHE_TAGS.destinations,
        SANITY_CACHE_TAGS.packages,
        SANITY_CACHE_TAGS.sitemap,
      ];
    case 'destination': {
      const tags: string[] = [
        SANITY_CACHE_TAGS.destinations,
        SANITY_CACHE_TAGS.siteSettings,
        SANITY_CACHE_TAGS.sitemap,
      ];
      if (slug) {
        tags.push(SANITY_CACHE_TAGS.destination(slug));
      }
      return tags;
    }
    case 'package':
      return [
        SANITY_CACHE_TAGS.packages,
        SANITY_CACHE_TAGS.destinations,
        SANITY_CACHE_TAGS.siteSettings,
      ];
    case 'calendarEvent':
      return [
        SANITY_CACHE_TAGS.calendarEvents,
        SANITY_CACHE_TAGS.destinations,
        SANITY_CACHE_TAGS.siteSettings,
      ];
    case 'faqItem':
      return [
        SANITY_CACHE_TAGS.faqItems,
        SANITY_CACHE_TAGS.destinations,
        SANITY_CACHE_TAGS.siteSettings,
      ];
    case 'instructor':
    case 'partner':
    case 'safetyProcedure':
    case 'visitedLocation':
      return [
        SANITY_CACHE_TAGS.community,
        SANITY_CACHE_TAGS.destinations,
        SANITY_CACHE_TAGS.siteSettings,
      ];
    default:
      return [];
  }
}

export async function POST(request: Request) {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (!secret) {
    console.error('[RevalidateSanity] SANITY_WEBHOOK_SECRET is not configured.');
    return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 });
  }

  if (!timingSafeBearerMatch(request.headers.get('authorization'), secret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: SanityWebhookPayload;
  try {
    body = (await request.json()) as SanityWebhookPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const docType = typeof body?._type === 'string' ? body._type : '';
  if (!ALLOWED_SANITY_TYPES.has(docType)) {
    return NextResponse.json({ error: 'Unsupported document type' }, { status: 400 });
  }

  const rawSlug =
    typeof body.slug === 'string'
      ? body.slug
      : body.slug && typeof (body.slug as { current?: unknown }).current === 'string'
        ? (body.slug as { current: string }).current
        : undefined;

  const safeSlug = rawSlug && /^[a-z0-9-]+$/i.test(rawSlug) ? rawSlug : undefined;
  const tags = resolveRevalidationTags(docType, safeSlug);

  for (const tag of tags) {
    revalidateTag(tag);
  }

  revalidatePath('/');
  revalidatePath('/', 'layout');
  revalidatePath('/sitemap.xml');
  if (safeSlug && docType === 'destination') {
    revalidatePath(`/destinos/${safeSlug}`);
  }

  return new Response(null, { status: 204 });
}
