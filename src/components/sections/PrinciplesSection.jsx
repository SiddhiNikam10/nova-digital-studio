import { PROJECT_PRINCIPLES } from '../../data/studioData';

export function PrinciplesSection() {
  return (
    <section
      id="principles"
      className="section"
      aria-labelledby="principles-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">07 / Project Principles</span>
            <h2 id="principles-heading" className="section-title">
              What good websites deliver—without fabricated testimonials.
            </h2>
          </div>
          <p className="section-lead">
            Because NOVA Digital Studio is a portfolio demonstration, we share
            the engineering principles behind every component rather than
            inventing fictional client quotes.
          </p>
        </div>

        <div className="principles-grid">
          {PROJECT_PRINCIPLES.map((principle) => (
            <article key={principle.code} className="principle-card">
              <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                {principle.code}
              </span>
              <h3 style={{ fontSize: 'var(--text-xl)' }}>{principle.title}</h3>
              <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
