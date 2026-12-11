import Image from 'next/image';
import { ArrowDown, ArrowUpRight, BookOpen, Files, Mail, MessageCircle } from 'lucide-react';
import PricingSection from '@/components/PricingSection';
import { LanguageProvider } from '@/lib/language-context';
import { RegionProvider } from '@/lib/region-context';
import { ThemeProvider } from '@/lib/theme-context';
import { marketingCopy } from '@/lib/marketing-copy';
import { contactEmail, sitePath, whatsappLink } from '@/lib/site';
import type { Language } from '@/lib/types';
import { InquiryForm } from './InquiryForm';
import { SiteChrome } from './SiteChrome';
import { WorkflowDemo } from './WorkflowDemo';

const caseIcons = [MessageCircle, Files, BookOpen];
const projects = [
  { name: 'Kalmi', image: '/kalmi.png', url: 'https://www.kalmi.com.ar' },
  { name: 'OneMore', image: '/onemore.png', url: 'https://www.one-more.es' },
  { name: 'CuatroGranos', image: '/cuatrogranos.png', url: 'https://www.cuatrogranos.com' },
];

export function MarketingHome({ locale }: { locale: Language }) {
  const copy = marketingCopy[locale];
  return (
    <SiteChrome locale={locale} page="home">
      <section className="site-hero">
        <div className="site-wrap site-hero-grid">
          <div className="site-hero-copy">
            <p className="site-eyebrow">{copy.eyebrow}</p>
            <h1>{copy.headline.map((line, index) =>
              <span key={line} className={index > 0 ? 'site-headline-accent' : undefined}>{line}{' '}</span>,
            )}</h1>
            <p className="site-lead">{copy.intro}</p>
            <div className="site-actions">
              <a className="site-button site-button-primary" href="#contact">{copy.cta}<ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="site-button site-button-secondary" href="#projects">{copy.projectsLink}<ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <WorkflowDemo copy={copy.demo} />
        </div>
      </section>

      <section id="services" className="site-wrap site-section site-services">
        <h2>{copy.useCases}</h2>
        <div className="site-three">
          {copy.cases.map((item, index) => {
            const Icon = caseIcons[index];
            return (
              <article key={item.title} className="use-case">
                <span className="use-case-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="projects" className="site-work site-section">
        <div className="site-wrap">
          <h2>{copy.projects}</h2>
          <p className="site-section-intro">{copy.projectIntro}</p>
          <div className="site-three">
            {projects.map(({ name, image, url }, index) => (
              <article className="work-card" key={name}>
                <div className="work-image">
                  <Image src={image} alt={name} width={1920} height={1080} sizes="(max-width: 720px) 94vw, 33vw" />
                </div>
                <div className="work-copy">
                  <p className="site-eyebrow">{copy.work[index].category}</p>
                  <h3>{name}</h3>
                  <p>{copy.work[index].problem}</p>
                  <p>{copy.work[index].result}</p>
                  <a className="site-text-link" href={url}>{copy.visit} {name}<ArrowUpRight size={16} aria-hidden="true" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-wrap site-section site-pilot">
        <div>
          <p className="site-eyebrow">{copy.pilotLabel}</p>
          <h2>{copy.pilot}</h2>
          <p className="site-section-intro">{copy.pilotIntro}</p>
        </div>
        <ol className="pilot-list">
          {copy.phases.map((phase, index) => (
            <li key={phase.title}>
              <span aria-hidden="true">{index + 1}</span>
              <div><h3>{phase.title}</h3><p>{phase.description}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="site-contact site-section">
        <div className="site-wrap site-contact-grid">
          <div>
            <p className="site-eyebrow">{copy.nav[2]}</p>
            <h2>{copy.form.title}</h2>
            <p className="site-section-intro">{copy.form.intro}</p>
            <p className="contact-other">{copy.form.other}</p>
            <div className="site-contact-links">
              <a className="site-text-link" href={`mailto:${contactEmail}`}><Mail size={17} aria-hidden="true" />{copy.emailLabel}</a>
              <a className="site-text-link" href={whatsappLink(copy.whatsappMessage)}><MessageCircle size={17} aria-hidden="true" />WhatsApp</a>
            </div>
            <div className="site-about">
              <Image src="/profilepro.png" alt="" width={72} height={72} />
              <div><h3>{copy.about}</h3><p>{copy.aboutText}</p></div>
            </div>
          </div>
          <InquiryForm copy={copy.form} privacyHref={sitePath(locale, 'privacy')} privacyLabel={copy.privacy} />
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
        {copy.privacyCopy.map((paragraph, index) => (
          <p key={paragraph}>
            {paragraph}{index === copy.privacyCopy.length - 1 && <> <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</>}
          </p>
        ))}
      </article>
    </SiteChrome>
  );
}
