import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ThemeProvider } from '@/themes/ThemeProvider';
import { SanityContentRepository } from '@/infrastructure/repositories/SanityContentRepository';
import { DestinationThemeSync } from './DestinationThemeSync';
import Home from '@/app/page';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const destinations = await new SanityContentRepository().listDestinations();
  return destinations.map(d => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const theme = await new SanityContentRepository().getDestinationBySlug(slug);
  if (!theme) return {};

  const destinationLabel = `${theme.name} - SP`;
  const destinationTitle = `Vivência de Escalada em ${destinationLabel}`;
  const fullDestinationTitle = `${destinationTitle} | Xperience Climb`;
  const canonicalUrl =
    slug === 'pedra-bela'
      ? 'https://climb.xperiencehubs.com'
      : `https://climb.xperiencehubs.com/destinos/${slug}`;

  return {
    title: destinationTitle,
    description: theme.seo.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullDestinationTitle,
      description: theme.seo.description,
      url: canonicalUrl,
      images: [
        {
          url: theme.seo.ogImage || '/images/site-og.jpg',
          width: 1200,
          height: 630,
          alt: theme.seo.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullDestinationTitle,
      description: theme.seo.description,
      images: [theme.seo.ogImage || '/images/site-og.jpg'],
    },
  };
}

export default async function DestinoPage({ params }: Props) {
  const { slug } = await params;
  const repo = new SanityContentRepository();
  const [theme, availableThemes] = await Promise.all([
    repo.getDestinationBySlug(slug),
    repo.listAllThemes(),
  ]);

  if (!theme) {
    redirect('/destinos/pedra-bela');
  }

  return (
    <ThemeProvider initialThemeId={slug} initialTheme={theme} initialThemes={availableThemes}>
      <DestinationThemeSync slug={slug} />
      <Home />
    </ThemeProvider>
  );
}
