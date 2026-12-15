'use client';

import { CalendarDays, PanelsTopLeft, ShoppingBag, Workflow } from 'lucide-react';
import { useId, useState, type KeyboardEvent } from 'react';
import type { ServiceKind, StudioCopy } from '@/lib/studio-copy';
import type { Language } from '@/lib/types';
import { ServiceDemo } from './ServiceDemos';

const icons = { landing: PanelsTopLeft, bookings: CalendarDays, shop: ShoppingBag, software: Workflow };

export interface ServiceOption {
  kind: ServiceKind;
  title: string;
  situation: string;
  description: string;
  price: string;
  plans: { name: string; price: string }[];
}

export function ServiceExplorer({ services, copy, locale }: { services: ServiceOption[]; copy: StudioCopy; locale: Language }) {
  const [active, setActive] = useState(0);
  const id = useId();

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = services.length;
    const targets: Record<string, number> = {
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0,
      End: count - 1,
    };
    const destination = targets[event.key];
    if (typeof destination !== 'number') return;

    event.preventDefault();
    setActive(destination);
    event.currentTarget.parentElement?.querySelectorAll('button')[destination]?.focus();
  }

  return (
    <div className="service-explorer">
      <p className="service-prompt studio-meta" id={`${id}-prompt`}>{copy.prompt}</p>
      <div className="service-tabs" role="tablist" aria-labelledby={`${id}-prompt`}>
        {services.map(({ kind }, index) => {
          const Icon = icons[kind];
          const selected = index === active;

          return (
            <button
              type="button"
              role="tab"
              key={kind}
              id={`${id}-${kind}-tab`}
              aria-controls={`${id}-${kind}-panel`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onKeyDown={(event) => handleTabKey(event, index)}
              onClick={() => setActive(index)}
            >
              <Icon size={18} strokeWidth={1.55} aria-hidden="true" />
              {copy.tabs[kind]}
            </button>
          );
        })}
      </div>
      {services.map(({ kind, title, situation, description, price, plans }, index) => (
        <div
          className="service-panel"
          key={kind}
          id={`${id}-${kind}-panel`}
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`${id}-${kind}-tab`}
          hidden={index !== active}
        >
          <div className="service-panel-copy">
            <p className="service-situation">{situation}</p>
            <h3>{title}</h3>
            <p className="service-description">{description}</p>
            <dl className="service-pricing">
              <div><dt className="studio-meta">{copy.build}</dt><dd className="studio-meta service-price">{price}</dd></div>
              <div>
                <dt className="studio-meta">{plans.length === 1 ? copy.maintenance : copy.maintenanceByScope}</dt>
                {plans.map((plan) => <dd key={plan.name} className="studio-meta service-price">{plan.name} · {plan.price}</dd>)}
              </div>
            </dl>
          </div>
          <div className="service-panel-demo"><ServiceDemo kind={kind} copy={copy} locale={locale} /></div>
        </div>
      ))}
    </div>
  );
}
