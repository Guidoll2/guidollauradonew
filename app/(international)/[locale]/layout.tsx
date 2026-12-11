import { notFound } from 'next/navigation';
import { SiteDocument } from '@/components/marketing/SiteDocument';
import '../../globals.css';
import '../../marketing.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ca' }];
}

export default async function Layout({ children, params }: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'ca') notFound();
  return <SiteDocument locale={locale}>{children}</SiteDocument>;
}
