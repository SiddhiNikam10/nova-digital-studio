import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectFilter } from '../components/ProjectFilter';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewProject, setPreviewProject] = useState(null);

  useDocumentMeta({
    title: 'Selected Work Archive — NOVA Digital Studio',
    description:
      'Browse all six concept frontend case studies from NOVA Digital Studio across E-commerce, Business, Portfolio, and Dashboard categories.',
    path: '/projects'
  });

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' || project.category === activeCategory;
      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.overview.toLowerCase().includes(query) ||
        project.stack.some((tech) => tech.toLowerCase().includes(query));

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="section section--no-border" aria-labelledby="archive-heading">
      <div className="container">
        <div style={{ marginBottom: '2rem' }}>
          <Button variant="ghost" size="sm" to="/">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Studio Home</span>
          </Button>
        </div>

        <div className="section-header">
          <div>
            <span className="section-eyebrow">Archive / Case Studies</span>
            <h1 id="archive-heading" className="section-title">
              All Concept Case Studies.
            </h1>
          </div>
          <p className="section-lead">
            Six fictional product and brand websites demonstrating responsive
            architecture, filtering, custom SVG compositions, and accessibility
            craft.
          </p>
        </div>

        <ProjectFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          resultCount={filteredProjects.length}
          totalCount={PROJECTS.length}
        />

        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.5rem' }}>
              No case studies matched your search
            </h2>
            <p className="text-secondary" style={{ marginBottom: '1.25rem' }}>
              Try clearing your query or selecting &ldquo;All&rdquo; categories.
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  onQuickPreview={setPreviewProject}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(previewProject)}
        onClose={() => setPreviewProject(null)}
        title={previewProject?.title || ''}
        subtitle={
          previewProject
            ? `CONCEPT CASE STUDY · ${previewProject.category.toUpperCase()} · ${previewProject.year}`
            : ''
        }
      >
        {previewProject && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div
              style={{
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '1px solid var(--border)',
                aspectRatio: '16 / 10'
              }}
            >
              <ProjectArtwork type={previewProject.artworkType} title={previewProject.title} />
            </div>
            <p className="text-secondary">{previewProject.overview}</p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <Button variant="ghost" onClick={() => setPreviewProject(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                to={`/projects/${previewProject.slug}`}
                onClick={() => setPreviewProject(null)}
              >
                <span>Open Full Case Study</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
