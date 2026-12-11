import { WebPage } from '@/components/marketing/MarketingPages';
import { siteMetadata } from '@/components/marketing/SiteDocument';

export const metadata = siteMetadata('es', 'web');

export default function Page() {
  return <WebPage locale="es" />;
}
