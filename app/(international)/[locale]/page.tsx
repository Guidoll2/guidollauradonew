import { notFound } from 'next/navigation';
import { MarketingHome } from '@/components/marketing/MarketingPages';
import { siteMetadata } from '@/components/marketing/SiteDocument';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'ca') notFound();
  return siteMetadata(locale, 'home');
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'ca') notFound();
  return <MarketingHome locale={locale} />;
}
