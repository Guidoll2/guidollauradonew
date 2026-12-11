import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Mail, MessageCircle, Plus } from 'lucide-react';
import PricingSection from '@/components/PricingSection';
import { LanguageProvider } from '@/lib/language-context';
import { RegionProvider } from '@/lib/region-context';
import { ThemeProvider } from '@/lib/theme-context';
import { marketingCopy } from '@/lib/marketing-copy';
import { contactEmail, sitePath, whatsappLink } from '@/lib/site';
import type { Language } from '@/lib/types';
import { AssistantOrb } from './AssistantOrb';
import { InquiryForm } from './InquiryForm';
import { ServiceChat } from './ServiceChat';
import { SiteChrome } from './SiteChrome';

const projects = [
  { name: 'Kalmi', image: '/kalmi.png', url: 'https://www.kalmi.com.ar' },
  { name: 'OneMore', image: '/onemore.png', url: 'https://www.one-more.es' },
  { name: 'CuatroGranos', image: '/cuatrogranos.png', url: 'https://www.cuatrogranos.com' },
];

export function MarketingHome({ locale }: { locale: Language }) {
  const copy = marketingCopy[locale];
  return (
    <SiteChrome locale={locale} page="home">
      <div className="site-opening">
        <section className="site-wrap site-hero">
          <div className="site-hero-copy">
            <p className="site-eyebrow">{copy.eyebrow}</p>
            <h1>{copy.headline.map((line) => <span key={line}>{line}{' '}</span>)}</h1>
            <p className="site-lead">{copy.intro}</p>
            <a className="site-hero-cta" href="#assistant">
              {copy.cta}<ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="orb-stage">
            <div className="orb-track orb-track-front" />
            <div className="orb-track orb-track-back" />
            <a className="orb-launcher" href="#assistant" aria-label={copy.cta}><AssistantOrb /></a>
          </div>
        </section>

        <div className="site-wrap">
          <ServiceChat locale={locale} privacyLabel={copy.privacy} contactLabel={copy.contact} />
        </div>
      </div>

      <section id="projects" className="site-wrap site-work site-section">
        <h2>{copy.projects}</h2>
        <div className="work-grid">
          {projects.map(({ name, image, url }, index) => (
            <article className="work-card" key={name}>
              <div className="work-image">
                <Image src={image} alt={name} width={1920} height={1080} sizes="(max-width: 720px) 90vw, 48vw" />
              </div>
              <div className="work-copy">
                <p className="site-eyebrow">{copy.work[index].category}</p>
                <h3>{name}</h3>
                <p>{copy.work[index].result}</p>
                <a className="site-text-link" href={url}>{copy.visit} {name}<ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="profile" className="site-profile">
        <div className="site-wrap site-profile-inner">
          <div className="profile-blurb">
            <Image src="/profilepro.png" alt="" width={100} height={100} />
            <div>
              <h2>{copy.about}</h2>
              <p>{copy.aboutText}</p>
              <div className="site-contact-links">
                <a className="site-text-link" href={`mailto:${contactEmail}`}><Mail size={16} aria-hidden="true" />{copy.emailLabel}</a>
                <a className="site-text-link" href={whatsappLink(copy.whatsappMessage)}><MessageCircle size={16} aria-hidden="true" />WhatsApp</a>
              </div>
            </div>
          </div>
          <details id="contact" className="profile-inquiry">
            <summary>{copy.contact}<Plus size={18} aria-hidden="true" /></summary>
            <InquiryForm copy={copy.form} privacyHref={sitePath(locale, 'privacy')} privacyLabel={copy.privacy} />
          </details>
        </div>
      </section>
    </SiteChrome>
  );
}

export function WebPage({ locale }: { locale: Language }) {
  const copy = marketingCopy[locale];

  return (
    <SiteChrome locale={locale} page="web">
      <section className="site-wrap site-section site-subpage">
        <h1>{copy.webTitle}</h1>
        <p className="site-lead">{copy.webIntro}</p>
      </section>
      <ThemeProvider initialLightMode={false}>
        <LanguageProvider fixedLanguage={locale}>
          <RegionProvider>
            <PricingSection showRegionPicker />
          </RegionProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SiteChrome>
  );
}

export function PrivacyPage({ locale }: { locale: Language }) {
  const copy = marketingCopy[locale];

  return (
    <SiteChrome locale={locale} page="privacy">
      <article className="site-wrap site-section site-subpage">
        <h1>{copy.privacy}</h1>
        <p>{copy.chatPrivacy}</p>
        {copy.privacyCopy.map((paragraph, index) => (
          <p key={paragraph}>
            {paragraph}{index === copy.privacyCopy.length - 1 && <> <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</>}
          </p>
        ))}
      </article>
    </SiteChrome>
  );
}
