import type { Metadata, Viewport } from 'next';
import { PrivyProvider } from '@/components/providers/PrivyProvider';
import { ThemeProvider } from '@/themes/ThemeProvider';
import { ThemeStyleProvider } from '@/themes/components/ThemeStyleProvider';
import { ConsoleFilter } from '@/components/providers/ConsoleFilter';
import { AppAuthProvider } from '@/hooks/useAuth';
import { SanityContentRepository } from '@/infrastructure/repositories/SanityContentRepository';
import '@/styles/globals.css';

import CookieBanner from '@/components/analytics/CookieBanner';
import GoogleScripts from '@/components/analytics/GoogleScripts';
// import FloatingChatButton from '@/components/chat/FloatingChatButton';
import StructuredData from '@/components/seo/StructuredData';

import { Inter, Big_Shoulders_Display, Fraunces, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const bigShoulders = Big_Shoulders_Display({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: false,
});

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['italic', 'normal'],
  variable: '--font-serif-it',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://climb.xperiencehubs.com'),
  title: {
    default: 'Vivência de Escalada em Rocha | Xperience Climb',
    template: '%s | Xperience Climb',
  },
  description:
    'Vivências de escalada em rocha e ecoturismo de aventura no interior de SP. Guias certificados, equipamentos homologados UIAA/CE, seguro e almoço incluso.',
  keywords:
    'escalada em pedra bela, vivência de escalada sp, curso de escalada em rocha sp, turismo de aventura sp, pedra bela tirolesa e escalada, ecoturismo pedra bela, escalada esportiva são paulo, escalada fazenda ipanema',
  authors: [{ name: 'Xperience Climb', url: 'https://climb.xperiencehubs.com' }],
  creator: 'Xperience Climb',
  publisher: 'Xperience Climb',
  icons: {
    icon: '/assets/logo.svg',
    shortcut: '/assets/logo.svg',
    apple: '/assets/logo.svg',
  },
  alternates: {
    canonical: 'https://climb.xperiencehubs.com',
  },
  openGraph: {
    title: 'Vivência de Escalada em Rocha | Xperience Climb',
    description:
      'Vivências de escalada em rocha e ecoturismo de aventura no interior de SP. Guias certificados, equipamentos homologados UIAA/CE, seguro e almoço incluso.',
    url: 'https://climb.xperiencehubs.com',
    siteName: 'Xperience Climb',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: '/images/site-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Xperience Climb - Vivência de Escalada em Rocha',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vivência de Escalada em Rocha | Xperience Climb',
    description:
      'Vivências de escalada em rocha e ecoturismo de aventura no interior de SP. Guias certificados, equipamentos homologados UIAA/CE, seguro e almoço incluso.',
    images: ['/images/site-og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'xYABOjbzyvk745iyRVZQmQawx5UaTHYMvFQodxKEpKw',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0F1116',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const activeSite = await new SanityContentRepository().getActiveSite();

  return (
    <html lang="pt-BR">
      <head>
        <StructuredData mode="global" />
      </head>
      <body
        className={`${inter.className} ${bigShoulders.variable} ${fraunces.variable} ${jetbrainsMono.variable} ${inter.variable} bg-white`}
      >
        <ConsoleFilter />
        <GoogleScripts />
        <ThemeProvider
          initialThemeId={activeSite.activeDestinationSlug}
          initialTheme={activeSite.activeTheme}
          initialThemes={activeSite.availableThemes}
        >
          <ThemeStyleProvider>
            <PrivyProvider>
              <AppAuthProvider>{children}</AppAuthProvider>
            </PrivyProvider>
          </ThemeStyleProvider>
        </ThemeProvider>
        <CookieBanner />
        {/* <FloatingChatButton /> */}
      </body>
    </html>
  );
}
