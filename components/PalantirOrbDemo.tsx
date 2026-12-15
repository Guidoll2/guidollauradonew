'use client';

import { Check, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import PalantirOrb from './PalantirOrb';

const specs = [
  ['Bundle Size', '~2KB'],
  ['Performance', '60fps'],
  ['Partículas', '12'],
  ['Capas', '7'],
];

export default function PalantirOrbDemo() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [size, setSize] = useState(56);
  const [showGrid, setShowGrid] = useState(true);
  const isLight = theme === 'light';
  const examples = [
    { title: 'Normal', description: 'Estado por defecto, ideal para uso general', size, feedback: '¡Orbe clickeado!' },
    { title: 'Compacto', description: 'Optimizado para móviles (48px)', size: 48, feedback: '¡Compacto!' },
    { title: 'Hero', description: 'Versión grande para destacar (80px)', size: 80, feedback: '¡Hero!' },
  ];

  return (
    <main className="marketing orb-demo">
      <div className="site-wrap site-section">
        <header className="demo-intro">
          <h1 className="site-display">Palantír Orb</h1>
          <p className="site-lead">Orbe vivo inspirado en LOTR, Siri y glassmorphism premium</p>
        </header>
        <div className="demo-controls">
          <div>
            <p className="demo-label" id="demo-theme">Tema</p>
            <div className="demo-toggle-group" role="group" aria-labelledby="demo-theme">
              <button type="button" className="demo-toggle" aria-pressed={isLight} onClick={() => setTheme('light')}>
                <Sun size={16} strokeWidth={1.6} aria-hidden="true" />Light
              </button>
              <button type="button" className="demo-toggle" aria-pressed={!isLight} onClick={() => setTheme('dark')}>
                <Moon size={16} strokeWidth={1.6} aria-hidden="true" />Dark
              </button>
            </div>
          </div>
          <div>
            <label className="demo-label" htmlFor="demo-size">Tamaño: {size}px</label>
            <input id="demo-size" className="demo-range" type="range" min="40" max="80" value={size} onChange={(event) => setSize(Number(event.target.value))} />
          </div>
          <div>
            <p className="demo-label" id="demo-grid">Grid de Fondo</p>
            <button type="button" className="demo-toggle" aria-pressed={showGrid} aria-describedby="demo-grid" onClick={() => setShowGrid(!showGrid)}>
              {showGrid ? <Check size={16} strokeWidth={1.6} aria-hidden="true" /> : <X size={16} strokeWidth={1.6} aria-hidden="true" />}
              {showGrid ? 'Activado' : 'Desactivado'}
            </button>
          </div>
        </div>
        <div className="demo-examples">
          {examples.map((example) => (
            <article className="demo-example" key={example.title}>
              <h2>{example.title}</h2>
              <p>{example.description}</p>
              <div className="demo-stage" data-tone={theme} data-grid={showGrid}>
                <PalantirOrb size={example.size} isLightMode={isLight} onClick={() => alert(example.feedback)} />
              </div>
            </article>
          ))}
        </div>
        <section className="demo-section" aria-labelledby="demo-contexts">
          <h2 className="site-heading" id="demo-contexts">Contextos de Uso</h2>
          <div className="demo-contexts">
            {(['light', 'dark'] as const).map((tone) => (
              <figure className="demo-stage" key={tone} data-tone={tone} data-grid={showGrid}>
                <PalantirOrb size={size} isLightMode={tone === 'light'} />
                <figcaption>{tone === 'light' ? 'Fondo Claro' : 'Fondo Oscuro'}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="demo-section" aria-labelledby="demo-specs">
          <h2 className="site-heading" id="demo-specs">Especificaciones Técnicas</h2>
          <dl className="demo-specs">
            {specs.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
