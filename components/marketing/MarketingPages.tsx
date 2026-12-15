import Image from 'next/image';
import { ArrowUpRight, ChevronDown, Mail, MessageCircle } from 'lucide-react';
import { consulting } from '@/lib/consulting-copy';
import { marketingCopy } from '@/lib/marketing-copy';
import { contactEmail, sitePath, whatsappLink } from '@/lib/site';
import { studioCopy } from '@/lib/studio-copy';
import type { Language } from '@/lib/types';
import { FounderNote } from './FounderNote';
import { HomeHero, HomeMaintenance, HomeProjects, HomeServices } from './HomeSections';
import { InquiryForm } from './InquiryForm';
import { ServiceChat } from './ServiceChat';
import { SiteChrome } from './SiteChrome';

export function MarketingHome({ locale }: { locale: Language }) {
  const d = consulting[locale];
  const copy = marketingCopy[locale];

  return (
    <SiteChrome locale={locale} page="home">
      <HomeHero locale={locale} />
      <HomeServices locale={locale} />
      <HomeMaintenance locale={locale} />
      <HomeProjects locale={locale} />
      <section id="profile" className="site-section studio-profile" aria-labelledby="profile-title">
        <div className="site-wrap site-split">
          <div>
            <p className="section-index studio-meta" aria-hidden="true">04 /</p>
            <h2 className="site-heading" id="profile-title">{d.nav[2]}</h2>
          </div>
          <div className="profile-copy">
            <p className="profile-bio">{d.bio}</p>
            <p>{d.job}</p>
            <div className="profile-method">
              <h3>{d.method}</h3>
              <p>{d.steps}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="site-section studio-faq" aria-labelledby="faq-title">
        <div className="site-wrap site-split">
          <div>
            <p className="section-index studio-meta" aria-hidden="true">05 /</p>
            <h2 className="site-heading" id="faq-title">{d.faq}</h2>
          </div>
          <div className="site-disclosures">
            {d.questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<ChevronDown size={18} strokeWidth={1.6} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="contact" className="site-section studio-contact" aria-labelledby="contact-title">
        <div className="site-wrap site-split">
          <div>
            <p className="section-index studio-meta" aria-hidden="true">06 / {d.nav[3]}</p>
            <h2 className="site-heading" id="contact-title">{d.cta}</h2>
            <FounderNote message={studioCopy[locale].founder} />
            <div className="contact-links">
              <a className="site-outline-link" href={`mailto:${contactEmail}`}><Mail size={17} strokeWidth={1.6} aria-hidden="true" />{copy.emailLabel}<ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" /></a>
              <a className="site-outline-link" href={whatsappLink(copy.whatsappMessage)}><MessageCircle size={17} strokeWidth={1.6} aria-hidden="true" />WhatsApp<ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" /></a>
            </div>
          </div>
          <div>
            <InquiryForm copy={copy.form} privacyHref={sitePath(locale, 'privacy')} privacyLabel={copy.privacy} />
            <div className="site-disclosures contact-assistant">
              <details>
                <summary>{d.assist}<ChevronDown size={18} strokeWidth={1.6} aria-hidden="true" /></summary>
                <ServiceChat locale={locale} privacyLabel={copy.privacy} contactLabel={copy.contact} />
              </details>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

export function WebPage({ locale }: { locale: Language }) {
  const copy = marketingCopy[locale];
  const d = consulting[locale];

  return (
    <SiteChrome locale={locale} page="web">
      <section className="studio-aura web-hero" aria-labelledby="web-title">
        <div className="site-wrap web-hero-inner">
          <div>
            <p className="site-eyebrow"><span className="studio-status-dot" aria-hidden="true" />{d.title}</p>
            <h1 className="site-display" id="web-title">{copy.webTitle}</h1>
            <p className="site-lead">{copy.webIntro}</p>
            <div className="site-actions">
              <a className="site-button" href={`${sitePath(locale)}#contact`}>{d.cta}<ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" /></a>
              <a className="site-text-link" href={`${sitePath(locale)}#projects`}>{d.nav[1]}<ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="web-preview">
            <Image src="/kalmi.png" alt="Kalmi" width={1920} height={1080} sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) 48vw, 550px" preload />
          </figure>
        </div>
      </section>
    </SiteChrome>
  );
}

export function PrivacyPage({ locale }: { locale: Language }) {
  const copy = marketingCopy[locale];

  return (
    <SiteChrome locale={locale} page="privacy">
      <article className="site-wrap site-section privacy-page">
        <h1 className="site-display">{copy.privacy}</h1>
        <div className="privacy-copy">
          <p>{copy.chatPrivacy}</p>
          {copy.privacyCopy.map((paragraph, index) => (
            <p key={paragraph}>
              {paragraph}{index === copy.privacyCopy.length - 1 && <> <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</>}
            </p>
          ))}
        </div>
      </article>
    </SiteChrome>
  );
}
