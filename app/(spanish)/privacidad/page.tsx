import { PrivacyPage } from '@/components/marketing/MarketingPages';
import { siteMetadata } from '@/components/marketing/SiteDocument';

export const metadata = siteMetadata('es', 'privacy');

export default function Page() {
  return <PrivacyPage locale="es" />;
}
