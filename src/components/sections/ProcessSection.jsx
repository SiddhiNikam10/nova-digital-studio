import { PROCESS_STEPS } from '../../data/studioData';

export function ProcessSection() {
  return (
    <section id="process" className="section" aria-labelledby="process-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">06 / Workflow</span>
            <h2 id="process-heading" className="section-title">
              A four-step delivery cadence built for predictable quality.
            </h2>
          </div>
          <p className="section-lead">
            From initial discovery to Vercel deployment checks, each phase has
            clear inputs, tangible outputs, and verification gates.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((item) => (
            <article key={item.step} className="process-step">
              <span className="process-step__num">STEP {item.step}</span>
              <div className="process-step__line" aria-hidden="true" />
              <h3 style={{ fontSize: 'var(--text-xl)' }}>{item.title}</h3>
              <p style={{ fontWeight: 500, fontSize: 'var(--text-sm)' }}>
                {item.summary}
              </p>
              <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
