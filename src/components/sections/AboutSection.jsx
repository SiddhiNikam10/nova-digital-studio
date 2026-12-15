import { useEffect, useState } from 'react';
import { Info } from 'lucide-react';
import { ABOUT_PILLARS, DEMO_STATS } from '../../data/studioData';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function AnimatedCounter({ target, suffix = '', start }) {
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!start) return undefined;
    if (prefersReducedMotion) {
      setCount(target);
      return undefined;
    }

    let rafId = null;
    const duration = 850;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [start, target, prefersReducedMotion]);

  const formatted = count < 10 && target < 10 ? `0${count}` : `${count}`;
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  const [statsRef, statsVisible] = useIntersectionObserver({ threshold: 0.25 });

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">01 / Studio Profile</span>
            <h2 id="about-heading" className="section-title">
              Built like an agency. Engineered as a frontend craft showcase.
            </h2>
          </div>
          <p className="section-lead">
            NOVA Digital Studio is a fictional creative studio designed to
            demonstrate editorial typography, modular React architecture, and
            real browser-native interactivity.
          </p>
        </div>

        <div className="about-grid">
          <div>
            <p className="about-statement">
              Great websites feel effortless to use because every spacing unit,
              keyboard state, and responsive grid decision was thought through
              before shipping.
            </p>
            <p className="about-copy">
              Rather than relying on bloated template builders or decorative
              filler, this demonstration studio focuses on clean functional
              components, predictable CSS custom properties, and native browser
              APIs such as IntersectionObserver, LocalStorage, and Clipboard.
            </p>
            <p className="about-copy">
              Every interactive element across this site—from category filtering
              and theme persistence to form validation and route lazy loading—is
              written in readable, maintainable JavaScript and CSS.
            </p>

            <div className="demo-disclosure" role="note">
              <Info size={18} style={{ color: 'var(--accent-text)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <div className="demo-disclosure__text">
                <strong>Demonstration Transparency:</strong> NOVA Digital Studio
                is a portfolio demonstration brand. All case studies, studio
                statistics, and timelines below are clearly labeled illustrative
                baselines rather than fabricated client claims.
              </div>
            </div>
          </div>

          <div>
            <div className="about-pillars">
              {ABOUT_PILLARS.map((pillar) => (
                <article key={pillar.title} className="pillar-card">
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </article>
              ))}
            </div>

            <div ref={statsRef} className="stats-grid" aria-label="Studio demonstration metrics">
              {DEMO_STATS.map((stat) => (
                <div key={stat.label} className="stat-box">
                  <span className="stat-box__tag">{stat.tag}</span>
                  <div className="stat-box__value">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      start={statsVisible}
                    />
                  </div>
                  <p className="stat-box__label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
