import { Check, CreditCard, Minus, Monitor, Notebook, Plus, Smartphone } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { ServiceKind, StudioCopy } from '@/lib/studio-copy';
import type { Language } from '@/lib/types';

function DemoFrame({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  return (
    <figure className="service-demo">
      <figcaption className="demo-caption studio-meta"><span>{title}</span><span>{label}</span></figcaption>
      <div className="demo-body">{children}</div>
    </figure>
  );
}

function LandingDemo({ copy }: { copy: StudioCopy['landing'] }) {
  const [device, setDevice] = useState<'mobile' | 'desktop'>('desktop');

  return (
    <>
      <div className="demo-toolbar">
        <div className="demo-options" role="group" aria-label={copy.title}>
          <button type="button" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')}>
            <Monitor size={14} aria-hidden="true" />{copy.desktop}
          </button>
          <button type="button" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')}>
            <Smartphone size={14} aria-hidden="true" />{copy.mobile}
          </button>
        </div>
        <span className="studio-meta">{device === 'desktop' ? '1280 px' : '390 px'}</span>
      </div>
      <div className="demo-viewport" data-device={device} aria-hidden="true">
        <div className="demo-viewport-chrome"><span /><span /></div>
        <div className="demo-viewport-content">
          <div>
            <p>{copy.headline}</p>
            <div className="demo-viewport-line" />
            <div className="demo-viewport-action" />
          </div>
          <div className="demo-viewport-image" />
        </div>
      </div>
    </>
  );
}

const sampleSlots = ['09:30', '11:00', '16:00'];

function BookingsDemo({ copy }: { copy: StudioCopy['bookings'] }) {
  const [slot, setSlot] = useState(sampleSlots[0]);

  return (
    <>
      <p className="demo-label studio-meta">{copy.slots}</p>
      <div className="demo-options demo-options-grid" role="group" aria-label={copy.slots}>
        {sampleSlots.map((time) => (
          <button type="button" key={time} aria-pressed={time === slot} onClick={() => setSlot(time)}>
            <time dateTime={time}>{time}</time>
          </button>
        ))}
      </div>
      <p className="demo-readout" role="status"><Check size={16} aria-hidden="true" />{copy.selected} · {slot}</p>
    </>
  );
}

const currencyLocale: Record<Language, string> = { es: 'es-ES', en: 'en-IE', ca: 'ca-ES' };

function ShopDemo({ copy, locale }: { copy: StudioCopy['shop']; locale: Language }) {
  const [quantity, setQuantity] = useState(1);
  const [paid, setPaid] = useState(false);
  const euros = new Intl.NumberFormat(currencyLocale[locale], { style: 'currency', currency: 'EUR' });

  function changeQuantity(change: number) {
    setQuantity((previous) => previous + change);
    setPaid(false);
  }

  return (
    <>
      <div className="demo-product">
        <span className="demo-product-icon" aria-hidden="true"><Notebook size={19} strokeWidth={1.5} /></span>
        <p>{copy.product}<span>{euros.format(18)}</span></p>
        <div className="demo-quantity" role="group" aria-label={copy.quantity}>
          <button type="button" aria-label={copy.fewer} disabled={quantity === 1} onClick={() => changeQuantity(-1)}><Minus size={13} aria-hidden="true" /></button>
          <output>{quantity}</output>
          <button type="button" aria-label={copy.more} disabled={quantity === 5} onClick={() => changeQuantity(1)}><Plus size={13} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="demo-total"><span>{copy.total}</span><strong>{euros.format(18 * quantity)}</strong></div>
      <div className="demo-checkout">
        <span><CreditCard size={16} strokeWidth={1.5} aria-hidden="true" />Stripe</span>
        <button type="button" className="demo-pay" disabled={paid} onClick={() => setPaid(true)}>{copy.pay}</button>
      </div>
      <p className="demo-feedback" role="status">{paid && copy.done}</p>
    </>
  );
}

function WorkflowDemo({ copy }: { copy: StudioCopy['software'] }) {
  const [stage, setStage] = useState(0);

  return (
    <>
      <p className="demo-task">{copy.task}</p>
      <div className="demo-options demo-options-grid demo-stages" role="group" aria-label={copy.status}>
        {copy.stages.map((label, index) => (
          <button type="button" key={label} aria-pressed={stage === index} onClick={() => setStage(index)}>{label}</button>
        ))}
      </div>
      <p className="demo-readout" role="status"><span className="demo-stage-dot" aria-hidden="true" />{copy.status} · {copy.stages[stage]}</p>
    </>
  );
}

export function ServiceDemo({ kind, copy, locale }: { kind: ServiceKind; copy: StudioCopy; locale: Language }) {
  const demos = {
    landing: <LandingDemo copy={copy.landing} />,
    bookings: <BookingsDemo copy={copy.bookings} />,
    shop: <ShopDemo copy={copy.shop} locale={locale} />,
    software: <WorkflowDemo copy={copy.software} />,
  };

  return <DemoFrame title={copy[kind].title} label={copy.demo}>{demos[kind]}</DemoFrame>;
}
