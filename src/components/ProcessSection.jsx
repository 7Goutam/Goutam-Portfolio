import { useState } from 'react';
import { PROCESS_STEPS } from '../data/portfolio.js';
import { Reveal } from './Reveal.jsx';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];

  return (
    <section className="section" id="process">
      <div className="wrap">
        <div className="section-header">
          <div>
            <p className="section-kicker">Process</p>
            <h2 className="section-title">How I take an idea to a screen</h2>
          </div>
          <p className="section-subtitle">
            Click any stage below to see the deliverables and principles that guide each step.
          </p>
        </div>

        <Reveal>
          <div className="process-rail" role="tablist" aria-label="Design and build process steps">
            {PROCESS_STEPS.map((step, idx) => (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-controls="process-detail-panel"
                className={`process-tab ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="process-num">{step.number}</span>
                <span className="process-tab-title">{step.title}</span>
                <span className="process-tab-short">{step.short}</span>
              </button>
            ))}
          </div>

          <div
            id="process-detail-panel"
            role="tabpanel"
            className="process-detail"
          >
            <div>
              <div className="process-detail-kicker">
                Step {current.number} · {current.title}
              </div>
              <h3>{current.principle}</h3>
              <p>{current.detail}</p>
            </div>

            <div className="process-meta-cards">
              <div className="process-meta-card">
                <small>Typical deliverable</small>
                <strong>{current.deliverable}</strong>
              </div>
              <div className="process-meta-card">
                <small>Core UX mindset</small>
                <strong>{current.principle}</strong>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
