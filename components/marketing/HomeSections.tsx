import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { consulting, maintenanceCopy } from '@/lib/consulting-copy';
import { marketingCopy } from '@/lib/marketing-copy';
import { studioCopy, type ServiceKind } from '@/lib/studio-copy';
import type { Language } from '@/lib/types';
import { BarcelonaClock } from './BarcelonaClock';
import { ServiceExplorer } from './ServiceExplorer';

const serviceOptions = [
  { kind: 'landing', copyIndex: 0, planIndices: [0] },
  { kind: 'bookings', copyIndex: 1, planIndices: [0, 1] },
  { kind: 'shop', copyIndex: 3, planIndices: [1] },
  { kind: 'software', copyIndex: 2, planIndices: [1] },
] as const satisfies readonly { kind: ServiceKind; copyIndex: number; planIndices: readonly number[] }[];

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
      <div className="site-wrap">
        <div className="hero-rail">
          <p className="studio-meta">{copy.title}</p>
          <BarcelonaClock availability={studioCopy[locale].availability} />
        </div>
        <div className="studio-hero-inner">
          <div className="studio-hero-copy">
            <h1 className="site-display" id="home-title">{copy.headline}</h1>
            <p className="hero-offer">
              {offer}{price && <> <strong className="studio-meta">{price}</strong></>}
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
              sizes="(max-width: 760px) min(130vw, 630px), (max-width: 1160px) 57vw, 640px"
              preload
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

export function HomeServices({ locale }: { locale: Language }) {
  const copy = consulting[locale];
  const ui = studioCopy[locale];
  const { plans } = maintenanceCopy[locale];
  const [, landingPrice] = copy.intro.split(/(?<=\.) (.+)/u);
  const services = serviceOptions.map(({ kind, copyIndex, planIndices }) => {
    const [situation, title, description] = copy.situations[copyIndex];
    return {
      kind, situation, title, description,
      price: kind === 'landing' ? landingPrice : ui.quote,
      plans: planIndices.map((index) => ({ name: plans[index].name, price: plans[index].price })),
    };
  });

  return (
    <section id="services" className="site-section studio-services" aria-labelledby="services-title">
      <div className="site-wrap">
        <p className="section-index studio-meta" aria-hidden="true">01 / {copy.nav[0]}</p>
        <h2 className="site-heading" id="services-title">{copy.services}</h2>
        <ServiceExplorer services={services} copy={ui} locale={locale} />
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
          <p className="section-index studio-meta" aria-hidden="true">02 / {studioCopy[locale].maintenance}</p>
          <h2 className="site-heading" id="maintenance-title">{copy.ongoing}</h2>
          <p>{intro}</p>
          <a className="site-text-link" href="#contact">{copy.cta}<ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" /></a>
        </div>
        <div className="maintenance-plans">
          {plans.map(({ name, price, description }) => (
            <article className="maintenance-plan" key={name}>
              <h3><span>{name} · </span><strong className="studio-meta">{price}</strong></h3>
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
        <p className="section-index studio-meta" aria-hidden="true">03 / {consulting[locale].nav[1]}</p>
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
                  <p className="studio-meta">{category}</p>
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
