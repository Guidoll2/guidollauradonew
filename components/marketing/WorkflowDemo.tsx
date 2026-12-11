'use client';

import { useState } from 'react';
import { ArrowRight, ClipboardCheck, MessageCircle, PenLine } from 'lucide-react';
import type { marketingCopy } from '@/lib/marketing-copy';

const icons = [MessageCircle, PenLine, ClipboardCheck];

export function WorkflowDemo({ copy }: { copy: typeof marketingCopy.es.demo }) {
  const [step, setStep] = useState(0);
  const active = copy.steps[step];
  const Icon = icons[step];

  return (
    <section className="workflow" aria-labelledby="workflow-title">
      <div className="workflow-head">
        <div className="workflow-demo-label"><span aria-hidden="true" />{copy.label}</div>
        <h2 id="workflow-title">{copy.title}</h2>
      </div>
      <div className="workflow-steps">
        {copy.steps.map((item, index) => {
          const StepIcon = icons[index];
          return (
            <button type="button" className="workflow-step" key={item.title}
              onClick={() => setStep(index)} aria-pressed={index === step} aria-controls="workflow-result">
              <StepIcon size={16} aria-hidden="true" /> {item.title}
            </button>
          );
        })}
      </div>
      <div className="workflow-result" id="workflow-result" aria-live="polite">
        <span className="workflow-result-label"><Icon size={17} aria-hidden="true" />{active.label}</span>
        <p>{active.body}</p>
      </div>
      <div className="workflow-bottom">
        <div className="workflow-progress" aria-hidden="true">
          {copy.steps.map((item, index) => <span key={item.title} data-complete={index <= step} />)}
        </div>
        <button type="button" className="workflow-next" onClick={() => setStep((step + 1) % copy.steps.length)}>
          {copy.steps[(step + 1) % copy.steps.length].title} <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
