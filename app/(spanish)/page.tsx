import { MarketingHome } from '@/components/marketing/MarketingPages';
import { siteMetadata } from '@/components/marketing/SiteDocument';

export const metadata = siteMetadata('es');

export default function Home() {
  return <MarketingHome locale="es" />;
}
