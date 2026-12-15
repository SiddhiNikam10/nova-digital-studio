import { ArrowLeft, Compass } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Button } from '../components/Button';

export default function NotFound() {
  useDocumentMeta({
    title: '404 · Page Not Found | NOVA Digital Studio',
    description: 'The requested page does not exist on NOVA Digital Studio.',
    path: '/404'
  });

  return (
    <section
      className="section section--no-border bg-grid"
      style={{ minHeight: '72vh', display: 'flex', alignItems: 'center' }}
      aria-labelledby="notfound-heading"
    >
      <div className="container" style={{ maxWidth: '720px' }}>
        <span className="badge badge--accent" style={{ marginBottom: '1.25rem' }}>
          <Compass size={13} aria-hidden="true" />
          <span>HTTP 404 · ROUTE NOT FOUND</span>
        </span>

        <h1
          id="notfound-heading"
          style={{
            fontSize: 'clamp(3.25rem, 2rem + 6vw, 6.5rem)',
            lineHeight: 0.95,
            marginBottom: '1.25rem'
          }}
        >
          404<span className="text-accent">.</span>
        </h1>

        <p className="text-secondary" style={{ fontSize: 'var(--text-lg)', marginBottom: '2rem' }}>
          This route does not exist—or you clicked our custom 404 route preview.
          Every nested path is handled gracefully by React Router and Vercel SPA
          rewrites.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
          <Button variant="primary" size="lg" to="/">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button variant="secondary" size="lg" to="/projects">
            <span>Browse Case Studies</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
