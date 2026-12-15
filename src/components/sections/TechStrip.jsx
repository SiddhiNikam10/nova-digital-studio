import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { TECH_STACK } from '../../data/studioData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function TechStrip() {
  const prefersReducedMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);

  const shouldAnimate = !prefersReducedMotion && !isPaused;

  return (
    <section className="tech-strip" aria-label="Core technologies and capabilities">
      <div className="container tech-strip__header">
        <span className="tech-strip__label">
          CORE STACK &amp; CAPABILITIES · {prefersReducedMotion ? 'REDUCED MOTION STATIC MODE' : 'HOVER TO PAUSE'}
        </span>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="btn btn--ghost btn--sm"
            aria-pressed={isPaused}
            aria-label={isPaused ? 'Resume technology marquee' : 'Pause technology marquee'}
          >
            {isPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>
        )}
      </div>

      {prefersReducedMotion ? (
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.85rem 2rem',
            paddingBlock: '0.35rem'
          }}
        >
          {TECH_STACK.map((item) => (
            <span key={item} className="tech-marquee__item">
              <span className="tech-marquee__dot" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      ) : (
        <div className={`tech-marquee ${!shouldAnimate ? 'tech-marquee--paused' : ''}`}>
          {[0, 1].map((loopIdx) => (
            <div
              key={loopIdx}
              className="tech-marquee__track"
              aria-hidden={loopIdx === 1 ? 'true' : undefined}
            >
              {TECH_STACK.map((item) => (
                <span key={`${loopIdx}-${item}`} className="tech-marquee__item">
                  <span className="tech-marquee__dot" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
