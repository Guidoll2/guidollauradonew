import { ArrowUpRight, Globe2, Linkedin } from 'lucide-react';
import type { ReactNode } from 'react';
import { marketingCopy } from '@/lib/marketing-copy';
import { languages, linkedinUrl, sitePath, type SitePage } from '@/lib/site';
import type { Language } from '@/lib/types';

const languageNames = { es: 'Español', en: 'English', ca: 'Català' };

export function SiteChrome({ locale, page, children }: { locale: Language; page: SitePage; children: ReactNode }) {
  const copy = marketingCopy[locale];
  const home = page === 'home' ? '' : sitePath(locale);

  return (
    <div className="marketing">
      <a className="site-skip" href="#main">{copy.skip}</a>
      <header className="site-header">
        <div className="site-wrap site-header-inner">
          <a className="site-brand" href={sitePath(locale)}>
            <span className="site-monogram" aria-hidden="true">gl</span>
            Guido Llauradó
          </a>
          <nav className="site-nav" aria-label={copy.nav[0]}>
            <a href={`${home}#services`}>{copy.nav[0]}</a>
            <a href={`${home}#projects`}>{copy.nav[1]}</a>
            <a href={`${home}#contact`}>{copy.nav[2]} <ArrowUpRight size={14} aria-hidden="true" /></a>
          </nav>
          <nav className="site-languages" aria-label={copy.language}>
            <Globe2 size={16} aria-hidden="true" />
            {languages.map((language) => (
              <a key={language} href={sitePath(language, page)} hrefLang={language} lang={language}
                aria-label={languageNames[language]} aria-current={language === locale ? 'page' : undefined}>
                {language.toUpperCase()}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="site-wrap site-footer-inner">
          <a className="site-brand" href={sitePath(locale)}>
            <span className="site-monogram" aria-hidden="true">gl</span>
            Guido Llauradó
          </a>
          <div className="site-footer-links">
            <a href={sitePath(locale, 'web')}>{copy.web}</a>
            <a href={sitePath(locale, 'privacy')}>{copy.privacy}</a>
            <a href={linkedinUrl}><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
