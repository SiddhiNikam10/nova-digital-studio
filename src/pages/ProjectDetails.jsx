import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Button } from '../components/Button';
import { ProjectArtwork } from '../components/ProjectArtwork';
import NotFound from './NotFound';

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useDocumentMeta({
    title: project
      ? `${project.title} — Case Study | NOVA Digital Studio`
      : 'Case Study Not Found — NOVA Digital Studio',
    description: project
      ? project.overview
      : 'The requested case study could not be found.',
    path: project ? `/projects/${project.slug}` : '/not-found'
  });

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!project) {
    return <NotFound />;
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article>
      <header className="case-hero">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.75rem' }}>
            <Button variant="ghost" size="sm" to="/projects">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>All Projects</span>
            </Button>
            <Button variant="ghost" size="sm" to="/#work">
              <span>Home Portfolio</span>
            </Button>
          </div>

          <span className="badge badge--accent" style={{ marginBottom: '1rem' }}>
            CONCEPT CASE STUDY · PORTFOLIO DEMONSTRATION
          </span>

          <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '0.75rem' }}>
            {project.title} — {project.subtitle}
          </h1>

          <p className="text-secondary" style={{ fontSize: 'var(--text-lg)', maxWidth: '64ch' }}>
            {project.overview}
          </p>

          <dl className="case-meta-grid">
            <div>
              <dt className="hero__spec-label">Category</dt>
              <dd className="hero__spec-value">{project.category}</dd>
            </div>
            <div>
              <dt className="hero__spec-label">Concept Year</dt>
              <dd className="hero__spec-value">{project.year}</dd>
            </div>
            <div>
              <dt className="hero__spec-label">Status</dt>
              <dd className="hero__spec-value">Fictional Portfolio Study</dd>
            </div>
            <div>
              <dt className="hero__spec-label">Primary Stack</dt>
              <dd className="hero__spec-value">{project.stack.join(', ')}</dd>
            </div>
          </dl>

          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--border-strong)',
              aspectRatio: '16 / 9',
              boxShadow: 'var(--shadow-lg)'
            }}
          >
            <ProjectArtwork type={project.artworkType} title={project.title} />
          </div>
        </div>
      </header>

      <section className="section section--no-border">
        <div className="container">
          <div className="case-content-grid">
            <div className="case-block">
              <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                01 · PROJECT CHALLENGE
              </span>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBlock: '0.6rem 0.9rem' }}>
                Problem Framing
              </h2>
              <p className="text-secondary">{project.challenge}</p>
            </div>

            <div className="case-block">
              <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                02 · DESIGN APPROACH
              </span>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBlock: '0.6rem 0.9rem' }}>
                Editorial &amp; UX Strategy
              </h2>
              <p className="text-secondary">{project.designApproach}</p>
            </div>

            <div className="case-block">
              <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                03 · MAIN FEATURES
              </span>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBlock: '0.6rem 0.9rem' }}>
                Key Functional Capabilities
              </h2>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {project.mainFeatures.map((feature) => (
                  <li
                    key={feature}
                    style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start', color: 'var(--text-secondary)' }}
                  >
                    <CheckCircle2
                      size={16}
                      style={{ color: 'var(--accent-text)', flexShrink: 0, marginTop: '4px' }}
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="case-block">
              <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                04 · DEVELOPMENT PROCESS
              </span>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBlock: '0.6rem 0.9rem' }}>
                Implementation Workflow
              </h2>
              <p className="text-secondary">{project.developmentProcess}</p>
            </div>

            <div className="case-block">
              <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                05 · TECHNOLOGY CHOICES
              </span>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBlock: '0.6rem 0.9rem' }}>
                Architecture &amp; Tooling
              </h2>
              <p className="text-secondary" style={{ marginBottom: '1rem' }}>
                {project.technologyChoices}
              </p>
              <div className="tag-list">
                {project.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="case-block">
              <span className="mono text-accent" style={{ fontSize: '0.72rem' }}>
                06 · PERFORMANCE &amp; ACCESSIBILITY
              </span>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBlock: '0.6rem 0.9rem' }}>
                Quality Considerations
              </h2>
              <p className="text-secondary">{project.performanceAccessibility}</p>
            </div>
          </div>

          <nav
            aria-label="Case study pagination"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '1rem',
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--border)'
            }}
          >
            <Button variant="secondary" to={`/projects/${prevProject.slug}`}>
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Prev: {prevProject.title}</span>
            </Button>

            <Button variant="primary" to={`/projects/${nextProject.slug}`}>
              <span>Next: {nextProject.title}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </nav>
        </div>
      </section>
    </article>
  );
}
