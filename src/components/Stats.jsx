import { useEffect, useState } from 'react';
import { STATS } from '../data/portfolio.js';
import { useInView } from '../hooks/useInView.js';

function AnimatedNumber({ value, decimals = 0, suffix = '', start }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!start) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let rafId;
    const duration = 850;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, start]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display);
  return (
    <>
      {formatted}
      {suffix}
    </>
  );
}

export function Stats() {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <div className="wrap" ref={ref}>
      <div className={`stats-grid reveal ${inView ? 'in-view' : ''}`}>
        {STATS.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <b className="stat-value">
              <AnimatedNumber
                value={stat.value}
                decimals={stat.decimals}
                suffix={stat.suffix}
                start={inView}
              />
            </b>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-detail">{stat.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
