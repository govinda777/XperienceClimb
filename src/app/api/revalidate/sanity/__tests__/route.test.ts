jest.mock('next/cache', () => ({
  revalidateTag: jest.fn(),
  revalidatePath: jest.fn(),
}));
jest.mock('next-sanity', () => ({
  createClient: jest.fn(),
}));

import { revalidatePath, revalidateTag } from 'next/cache';
import { POST } from '../route';

describe('POST /api/revalidate/sanity', () => {
  const originalSecret = process.env.SANITY_WEBHOOK_SECRET;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.SANITY_WEBHOOK_SECRET = 'test-super-secret-token';
  });

  afterAll(() => {
    process.env.SANITY_WEBHOOK_SECRET = originalSecret;
  });

  it('returns 401 when authorization header is missing or invalid', async () => {
    const reqNoAuth = new Request('http://localhost:3000/api/revalidate/sanity', {
      method: 'POST',
      body: JSON.stringify({ _type: 'destination', slug: 'pedra-bela' }),
    });
    const res1 = await POST(reqNoAuth);
    expect(res1.status).toBe(401);

    const reqBadAuth = new Request('http://localhost:3000/api/revalidate/sanity', {
      method: 'POST',
      headers: { authorization: 'Bearer wrong-secret' },
      body: JSON.stringify({ _type: 'destination', slug: 'pedra-bela' }),
    });
    const res2 = await POST(reqBadAuth);
    expect(res2.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it('returns 400 for malformed JSON or disallowed _type', async () => {
    const reqInvalidJson = new Request('http://localhost:3000/api/revalidate/sanity', {
      method: 'POST',
      headers: { authorization: 'Bearer test-super-secret-token' },
      body: 'not-json{',
    });
    expect((await POST(reqInvalidJson)).status).toBe(400);

    const reqUnknownType = new Request('http://localhost:3000/api/revalidate/sanity', {
      method: 'POST',
      headers: { authorization: 'Bearer test-super-secret-token' },
      body: JSON.stringify({ _type: 'arbitraryUntrustedType' }),
    });
    expect((await POST(reqUnknownType)).status).toBe(400);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it('revalidates destination tags and paths and returns 204', async () => {
    const req = new Request('http://localhost:3000/api/revalidate/sanity', {
      method: 'POST',
      headers: { authorization: 'Bearer test-super-secret-token' },
      body: JSON.stringify({ _type: 'destination', slug: 'fazenda-ipanema' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(204);
    expect(revalidateTag).toHaveBeenCalledWith('destinations');
    expect(revalidateTag).toHaveBeenCalledWith('site-settings');
    expect(revalidateTag).toHaveBeenCalledWith('sitemap');
    expect(revalidateTag).toHaveBeenCalledWith('destination:fazenda-ipanema');
    expect(revalidatePath).toHaveBeenCalledWith('/');
    expect(revalidatePath).toHaveBeenCalledWith('/', 'layout');
    expect(revalidatePath).toHaveBeenCalledWith('/sitemap.xml');
    expect(revalidatePath).toHaveBeenCalledWith('/destinos/fazenda-ipanema');
  });

  it('revalidates package, destinations and site-settings tags and returns 204', async () => {
    const req = new Request('http://localhost:3000/api/revalidate/sanity', {
      method: 'POST',
      headers: { authorization: 'Bearer test-super-secret-token' },
      body: JSON.stringify({ _type: 'package', slug: { current: 'anual' } }),
    });

    const res = await POST(req);
    expect(res.status).toBe(204);
    expect(revalidateTag).toHaveBeenCalledWith('packages');
    expect(revalidateTag).toHaveBeenCalledWith('destinations');
    expect(revalidateTag).toHaveBeenCalledWith('site-settings');
  });

  it('revalidates calendarEvent, faqItem and instructor tags and returns 204', async () => {
    const types = [
      { _type: 'calendarEvent', expectedTag: 'calendar-events' },
      { _type: 'faqItem', expectedTag: 'faq-items' },
      { _type: 'instructor', expectedTag: 'community' },
    ];

    for (const { _type, expectedTag } of types) {
      jest.clearAllMocks();
      const req = new Request('http://localhost:3000/api/revalidate/sanity', {
        method: 'POST',
        headers: { authorization: 'Bearer test-super-secret-token' },
        body: JSON.stringify({ _type }),
      });

      const res = await POST(req);
      expect(res.status).toBe(204);
      expect(revalidateTag).toHaveBeenCalledWith(expectedTag);
      expect(revalidateTag).toHaveBeenCalledWith('destinations');
      expect(revalidateTag).toHaveBeenCalledWith('site-settings');
    }
  });
});
