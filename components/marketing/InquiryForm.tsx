'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { marketingCopy } from '@/lib/marketing-copy';

function getSource() {
  const search = new URLSearchParams(location.search);
  const campaign = ['utm_source', 'utm_medium', 'utm_campaign']
    .flatMap((key) => {
      const value = search.get(key)?.trim().slice(0, 100);
      return value ? [`${key}=${value}`] : [];
    }).join(', ');

  if (campaign || !document.referrer) return campaign;
  const referrer = new URL(document.referrer);
  return referrer.origin === location.origin ? '' : referrer.hostname.slice(0, 100);
}

export function InquiryForm({ copy, privacyHref, privacyLabel }: {
  copy: typeof marketingCopy.es.form;
  privacyHref: string;
  privacyLabel: string;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'invalid' | 'error'>('idle');
  const source = useRef('');

  useEffect(() => {
    source.current = getSource();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('sending');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, source: source.current }),
      });

      if (!response.ok) {
        setStatus(response.status === 400 ? 'invalid' : 'error');
        return;
      }

      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <div className="inquiry-fields">
        <label>{copy.name}<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>{copy.email}<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>{copy.company}<input name="company" autoComplete="organization" required maxLength={150} /></label>
      <label>{copy.message}
        <textarea name="message" rows={4} required maxLength={3000} placeholder={copy.placeholder} />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden />
      <p className="inquiry-notice">{copy.notice} <a href={privacyHref}>{privacyLabel}</a></p>
      <button className="site-button site-button-primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? copy.sending : copy.send}<ArrowUpRight size={17} aria-hidden="true" />
      </button>
      <p className="inquiry-status" data-status={status} role="status">
        {(status === 'success' || status === 'error' || status === 'invalid') && copy[status]}
      </p>
    </form>
  );
}
