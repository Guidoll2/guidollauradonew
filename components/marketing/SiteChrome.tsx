import { ArrowUpRight, CodeXml, Linkedin } from 'lucide-react';
import type { ReactNode } from 'react';
import { marketingCopy } from '@/lib/marketing-copy';
import { languages, linkedinUrl, sitePath, type SitePage } from '@/lib/site';
import type { Language } from '@/lib/types';
import { consulting } from '@/lib/consulting-copy';

const languageNames = { es: 'Español', en: 'English', ca: 'Català' };

export function SiteChrome({ locale, page, children }: { locale: Language; page: SitePage; children: ReactNode }) {
  const copy = marketingCopy[locale];
  const { nav } = consulting[locale];
  const home = page === 'home' ? '' : sitePath(locale);

  return (
    <div className="marketing">
      <a className="site-skip" href="#main">{copy.skip}</a>
      <header className="site-header">
        <div className="site-wrap site-header-inner">
          <a className="site-brand" href={sitePath(locale)}>
            <span className="site-brand-mark" aria-hidden="true"><CodeXml size={17} strokeWidth={1.7} /></span>
            <span>Guido Llauradó</span>
          </a>
          <nav className="site-nav" aria-label={copy.navLabel}>
            <a href={`${home}#services`}>{nav[0]}</a>
            <a href={`${home}#projects`}>{nav[1]}</a>
            <a href={`${home}#profile`}>{nav[2]}</a>
          </nav>
          <div className="site-header-tools">
            <nav className="site-languages" aria-label={copy.language}>
              {languages.map((language) => (
                <a key={language} href={sitePath(language, page)} hrefLang={language} lang={language}
                  aria-label={`${language.toUpperCase()} ${languageNames[language]}`} aria-current={language === locale ? 'page' : undefined}>
                  {language.toUpperCase()}
                </a>
              ))}
            </nav>
            <a className="site-button site-header-contact" href={`${home}#contact`}>
              {nav[3]} <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="site-wrap site-footer-inner">
          <span>Guido Llauradó <span aria-hidden="true">·</span> {locale === 'en' ? 'Catalonia' : locale === 'es' ? 'Cataluña' : 'Catalunya'}</span>
          <div className="site-footer-links">
            <a href={sitePath(locale, 'web')}>{copy.web}</a>
            <a href={sitePath(locale, 'privacy')}>{copy.privacy}</a>
            <a href={linkedinUrl}><Linkedin size={15} aria-hidden="true" /> LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
