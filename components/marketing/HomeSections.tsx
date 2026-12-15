import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, CalendarDays, MapPin, PanelsTopLeft, ShoppingBag, Workflow } from 'lucide-react';
import { consulting, maintenanceCopy } from '@/lib/consulting-copy';
import { marketingCopy } from '@/lib/marketing-copy';
import type { Language } from '@/lib/types';

const serviceIcons = [PanelsTopLeft, CalendarDays, Workflow, ShoppingBag];

const projects = [
  { index: 1, name: 'OneMore', image: '/onemore.png' },
  { index: 2, name: 'CuatroGranos', image: '/cuatrogranos.png' },
  { index: 0, name: 'Kalmi', image: '/kalmi.png' },
];

export function HomeHero({ locale }: { locale: Language }) {
  const copy = consulting[locale];
  const [offer, price] = copy.intro.split(/(?<=\.) (.+)/u);

  return (
    <section className="studio-hero studio-aura" aria-labelledby="home-title">
      <div className="site-wrap studio-hero-inner">
        <div className="studio-hero-copy">
          <p className="site-eyebrow"><span className="studio-status-dot" aria-hidden="true" />{copy.title}</p>
          <h1 className="site-display" id="home-title">{copy.headline}</h1>
          <p className="hero-offer">
            {offer}{price && <> <strong>{price}</strong></>}
          </p>
          <div className="site-actions">
            <a className="site-button" href="#contact">{copy.cta}<ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" /></a>
            <a className="site-text-link" href="#projects">{copy.nav[1]}<ArrowDownRight size={16} strokeWidth={1.7} aria-hidden="true" /></a>
          </div>
          <p className="hero-location"><MapPin size={15} strokeWidth={1.65} aria-hidden="true" />{copy.location}</p>
        </div>
        <figure className="hero-portrait">
          <Image
            src="/profilepro.png"
            alt="Guido Llauradó"
            fill
            sizes="(max-width: 760px) min(130vw, 720px), (max-width: 1160px) 64vw, 720px"
            preload
          />
        </figure>
      </div>
    </section>
  );
}

export function HomeServices({ locale }: { locale: Language }) {
  const copy = consulting[locale];

  return (
    <section id="services" className="site-section studio-services" aria-labelledby="services-title">
      <div className="site-wrap">
        <h2 className="site-heading" id="services-title">{copy.services}</h2>
        <ul className="studio-service-grid">
          {copy.situations.map(([situation, title, description], index) => {
            const Icon = serviceIcons[index];
            return (
              <li className="studio-service" key={title}>
                <span className="service-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.5} /></span>
                <h3>{title}</h3>
                <p className="service-situation">{situation}</p>
                <p className="service-description">{description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function HomeMaintenance({ locale }: { locale: Language }) {
  const copy = consulting[locale];
  const { intro, plans } = maintenanceCopy[locale];

  return (
    <section className="site-section studio-maintenance" aria-labelledby="maintenance-title">
      <div className="site-wrap site-split">
        <div className="maintenance-intro">
          <h2 className="site-heading" id="maintenance-title">{copy.ongoing}</h2>
          <p>{intro}</p>
          <a className="site-text-link" href="#contact">{copy.cta}<ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" /></a>
        </div>
        <div className="maintenance-plans">
          {plans.map(({ name, price, description }) => (
            <article className="maintenance-plan" key={name}>
              <h3><span>{name} · </span><strong>{price}</strong></h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeProjects({ locale }: { locale: Language }) {
  const copy = marketingCopy[locale];
  const { challenge, delivered } = consulting[locale];

  return (
    <section id="projects" className="site-section" aria-labelledby="projects-title">
      <div className="site-wrap">
        <h2 className="site-heading" id="projects-title">{copy.projects}</h2>
        <div className="studio-project-grid">
          {projects.map(({ index, name, image }) => {
            const { category, problem, result } = copy.work[index];
            return (
              <article className="studio-project" key={name}>
                <div className="project-image">
                  <Image src={image} alt={name} width={1920} height={1080} sizes="(max-width: 760px) 86vw, (max-width: 1200px) 45vw, 560px" />
                </div>
                <div className="project-copy">
                  <p className="site-eyebrow">{category}</p>
                  <h3>{name}</h3>
                  <dl>
                    <div><dt>{challenge}</dt><dd>{problem}</dd></div>
                    <div><dt>{delivered}</dt><dd>{result}</dd></div>
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
