import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { consulting } from '@/lib/consulting-copy';
import { marketingCopy } from '@/lib/marketing-copy';
import { contactEmail, sitePath, whatsappLink } from '@/lib/site';
import type { Language } from '@/lib/types';
import { InquiryForm } from './InquiryForm';
import { ServiceChat } from './ServiceChat';
import { SiteChrome } from './SiteChrome';

const cases = [
  { name: 'Kalmi', image: '/kalmi.png' },
  { name: 'OneMore', image: '/onemore.png' },
  { name: 'CuatroGranos', image: '/cuatrogranos.png' },
];

export function MarketingHome({ locale }: { locale: Language }) {
  const d = consulting[locale];
  const copy = marketingCopy[locale];
  return (
    <SiteChrome locale={locale} page="home">
      <section className="site-wrap editorial-hero">
        <div>
          <p className="editorial-label">{d.title}</p>
          <h1>{d.headline}</h1>
          <p className="editorial-intro">{d.intro}</p>
          <div className="editorial-actions">
            <a className="site-button" href="#contact">{d.cta}<ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href="#projects">{d.nav[1]} ↗</a>
          </div>
          <p className="editorial-location">{d.location}</p>
        </div>
        <Image src="/profilepro.png" alt="Guido Llauradó" width={720} height={480} sizes="(max-width: 700px) 90vw, 35vw" preload />
      </section>
      <section id="services" className="site-wrap editorial-section">
        <h2>{d.services}</h2>
        <dl className="editorial-services">
          {d.situations.map(([situation, title, description]) => (
            <div key={title}><dt><span>{title}</span>{situation}</dt><dd>{description}</dd></div>
          ))}
        </dl>
      </section>
      <section className="editorial-ongoing">
        <div className="site-wrap editorial-split">
          <h2>{d.ongoing}</h2>
          <div><p>{d.agreement}</p><a href="#contact">{d.cta} ↗</a></div>
        </div>
      </section>
      <section id="projects" className="site-wrap editorial-section">
        <h2>{copy.projects}</h2>
        {[1, 2, 0].map((index) => (
          <article className="editorial-case" key={cases[index].name}>
            <Image src={cases[index].image} alt={cases[index].name} width={1920} height={1080} sizes="(max-width: 700px) 90vw, 45vw" />
            <div>
              <p className="editorial-label">{copy.work[index].category}</p>
              <h3>{cases[index].name}</h3>
              <dl><dt>{d.challenge}</dt><dd>{copy.work[index].problem}</dd><dt>{d.delivered}</dt><dd>{copy.work[index].result}</dd></dl>
            </div>
          </article>
        ))}
      </section>
      <section id="profile" className="site-wrap editorial-section editorial-split">
        <h2>{d.nav[2]}</h2><div><p>{d.bio}</p><p>{d.job}</p><h3>{d.method}</h3><p>{d.steps}</p></div>
      </section>
      <section className="site-wrap editorial-section editorial-split">
        <h2>{d.faq}</h2><div className="editorial-faq">{d.questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <section id="contact" className="editorial-contact">
        <div className="site-wrap editorial-split">
          <div><h2>{d.cta}</h2><div className="editorial-actions"><a href={`mailto:${contactEmail}`}>{copy.emailLabel} ↗</a><a href={whatsappLink(copy.whatsappMessage)}>WhatsApp ↗</a></div></div>
          <div>
            <InquiryForm copy={copy.form} privacyHref={sitePath(locale, 'privacy')} privacyLabel={copy.privacy} />
            <details className="editorial-assistant"><summary>{d.assist}</summary><ServiceChat locale={locale} privacyLabel={copy.privacy} contactLabel={copy.contact} /></details>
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
      <section className="site-wrap site-section site-subpage">
        <p className="editorial-label">{d.title}</p>
        <h1>{copy.webTitle}</h1>
        <p className="site-lead">{d.situations[3][2]}</p>
        <div className="editorial-actions">
          <a className="site-button" href={`${sitePath(locale)}#contact`}>{d.cta}</a>
          <a href={`${sitePath(locale)}#projects`}>{d.nav[1]} ↗</a>
        </div>
      </section>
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
