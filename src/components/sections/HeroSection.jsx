import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../Button';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 50, y: 35 });

  const handleMouseMove = (event) => {
    if (prefersReducedMotion) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="hero bg-grid"
      onMouseMove={handleMouseMove}
      aria-labelledby="hero-heading"
    >
      {!prefersReducedMotion && (
        <div
          className="hero__spotlight"
          aria-hidden="true"
          style={{
            background: `radial-gradient(620px circle at ${pointer.x}% ${pointer.y}%, var(--accent-subtle), transparent 65%)`
          }}
        />
      )}

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero__meta-bar">
          <div className="status-pill">
            <span className="status-pill__dot" aria-hidden="true" />
            <span>Demo Studio · Available for Selected Concepts</span>
          </div>
          <span className="hero__coords">
            {SITE_CONFIG.locationLabel} · REACT 18 / VITE
          </span>
        </div>

        <div className="hero__grid">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 id="hero-heading" className="hero__headline">
              We build{' '}
              <span className="hero__highlight">digital experiences</span> that
              make brands{' '}
              <span className="hero__highlight">impossible to ignore.</span>
            </h1>

            <p className="hero__subtitle">
              We design and develop fast, responsive, and thoughtful websites
              that turn ideas into meaningful digital experiences.
            </p>

            <div className="hero__cta-row">
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollTo('work')}
              >
                <span>Explore Our Work</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollTo('contact')}
              >
                <span>Let&apos;s Talk</span>
              </Button>
            </div>

            <dl className="hero__specs">
              <div>
                <dt className="hero__spec-label">Architecture</dt>
                <dd className="hero__spec-value">React + Semantic HTML5</dd>
              </div>
              <div>
                <dt className="hero__spec-label">Design System</dt>
                <dd className="hero__spec-value">CSS3 Tokens &amp; Clamp</dd>
              </div>
              <div>
                <dt className="hero__spec-label">Project Scope</dt>
                <dd className="hero__spec-value">Portfolio Concept Showcase</dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Abstract architectural geometry representing NOVA Digital Studio engineering"
          >
            <div className="hero-visual__header">
              <span>SYS.01 // EDITORIAL MATRIX</span>
              <span className="text-accent">ACTIVE</span>
            </div>

            <div className="hero-visual__canvas">
              <svg
                viewBox="0 0 420 380"
                className="hero-visual__svg"
                role="img"
                aria-label="Animated concentric orbital geometry and coordinate grid"
              >
                {/* Structural Crosshairs */}
                <line x1="210" y1="16" x2="210" y2="364" stroke="var(--border)" strokeWidth="1" />
                <line x1="20" y1="190" x2="400" y2="190" stroke="var(--border)" strokeWidth="1" />
                <rect x="46" y="34" width="328" height="312" rx="18" fill="none" stroke="var(--border)" strokeWidth="1" />

                {/* Outer Orbital Ring */}
                <g className="hero-visual__orbit">
                  <circle
                    cx="210"
                    cy="190"
                    r="134"
                    fill="none"
                    stroke="var(--border-strong)"
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                  />
                  <circle cx="210" cy="56" r="6" fill="var(--accent)" />
                  <circle cx="344" cy="190" r="4" fill="var(--text-primary)" />
                </g>

                {/* Inner Counter-Rotating Ring */}
                <g className="hero-visual__orbit--reverse">
                  <circle
                    cx="210"
                    cy="190"
                    r="88"
                    fill="none"
                    stroke="var(--accent-border)"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="148"
                    y="128"
                    width="124"
                    height="124"
                    rx="14"
                    fill="none"
                    stroke="var(--text-secondary)"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                  <circle cx="298" cy="190" r="5" fill="var(--accent)" />
                </g>

                {/* Core Focal Anchor */}
                <circle cx="210" cy="190" r="34" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
                <path
                  d="M199 202V178H204.5L215.5 193V178H221V202H215.5L204.5 187V202H199Z"
                  fill="var(--text-primary)"
                />

                {/* Technical Labels */}
                <text x="60" y="56" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  GRID 12-COL
                </text>
                <text x="292" y="334" fill="var(--accent-text)" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  WCAG AA+
                </text>
              </svg>
            </div>

            <div className="hero-visual__footer">
              <span>{SITE_CONFIG.shortName} DESIGN SYSTEM</span>
              <span>320PX → 1920PX</span>
            </div>
          </motion.div>
        </div>

        <div className="hero__scroll-indicator">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('about');
            }}
            className="scroll-cue"
          >
            <span className="scroll-cue__line" aria-hidden="true" />
            <span>Scroll to explore</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>

          <span>01 / 08 SECTIONS</span>
        </div>
      </div>
    </section>
  );
}
