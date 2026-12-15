import { consulting } from '@/lib/consulting-copy';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { marketingCopy } from '@/lib/marketing-copy';
import { languages, sitePath, siteUrl, type SitePage } from '@/lib/site';
import type { Language } from '@/lib/types';

const inter = localFont({
  src: '../../app/fonts/inter-latin.woff2',
  weight: '400 700',
  variable: '--studio-font',
  display: 'swap',
});

const jetBrainsMono = localFont({
  src: '../../app/fonts/jetbrains-mono-latin.woff2',
  weight: '400 600',
  variable: '--studio-mono',
  display: 'swap',
});

export function SiteDocument({ locale, children }: { locale: Language; children: ReactNode }) {
  return <html lang={locale} className={`${inter.variable} ${jetBrainsMono.variable}`}><body>{children}</body></html>;
}

export function siteMetadata(locale: Language, page: SitePage = 'home'): Metadata {
  const copy = marketingCopy[locale];
  const title = `${{ home: consulting[locale].title, web: copy.webTitle, privacy: copy.privacy }[page]} | Guido Llauradó`;
  const description = { home: consulting[locale].intro, web: copy.webIntro, privacy: copy.privacyCopy[0] }[page];
  const url = sitePath(locale, page);
  const images = [{ url: '/social-consulting.jpg', width: 1200, height: 630, alt: 'Guido Llauradó' }];

  return {
    metadataBase: siteUrl,
    title,
    description,
    authors: [{ name: 'Guido Llauradó' }],
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(languages.map((language) => [language, sitePath(language, page)])),
        'x-default': sitePath('es', page),
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'Guido Llauradó',
      title,
      description,
      url,
      locale: { es: 'es_ES', en: 'en_GB', ca: 'ca_ES' }[locale],
      images: page === 'home' ? images : undefined,
    },
    twitter: { card: page === 'home' ? 'summary_large_image' : 'summary', title, description, images: page === 'home' ? images : undefined },
  };
}
