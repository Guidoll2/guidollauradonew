import { notFound } from 'next/navigation';
import { PrivacyPage } from '@/components/marketing/MarketingPages';
import { siteMetadata } from '@/components/marketing/SiteDocument';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'ca') notFound();
  return siteMetadata(locale, 'privacy');
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'ca') notFound();
  return <PrivacyPage locale={locale} />;
}
