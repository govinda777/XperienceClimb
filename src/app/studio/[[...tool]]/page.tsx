import type { Metadata, Viewport } from 'next';
import { StudioClient } from './StudioClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Sanity Studio | Xperience Climb',
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
};

export default function StudioPage() {
  return <StudioClient />;
}
