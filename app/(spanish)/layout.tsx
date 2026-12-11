import { SiteDocument } from '@/components/marketing/SiteDocument';
import '../globals.css';
import '../marketing.css';

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}
