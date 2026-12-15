'use client';

import { useEffect, useState } from 'react';

const barcelonaTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Madrid',
  timeZoneName: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export function BarcelonaClock({ availability }: { availability: string }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => setTime(barcelonaTime.format(Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className="barcelona-clock studio-meta">
      <span className="availability-dot" aria-hidden="true" />
      <span>{availability}</span>
      <span className="clock-place">
        Barcelona · {time ? <time dateTime={time.slice(0, 5)}>{time}</time> : <span className="clock-placeholder" aria-hidden="true">--:-- CET</span>}
      </span>
    </p>
  );
}
