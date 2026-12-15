import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { Button } from '../Button';
import { Modal } from '../Modal';
import { ProjectArtwork } from '../ProjectArtwork';
import { ProjectCard } from '../ProjectCard';
import { ProjectFilter } from '../ProjectFilter';

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewProject, setPreviewProject] = useState(null);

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

  const clearFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">03 / Selected Work</span>
            <h2 id="work-heading" className="section-title">
              Six concept case studies built to demonstrate UI range.
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <p className="section-lead">
              Filter by category or search by stack without page reloads. Open
              any quick preview modal or explore full case-study breakdowns.
            </p>
            <Button variant="ghost" size="sm" to="/projects">
              <span>View Full Archive Page</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Button>
          </div>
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
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.5rem' }}>
              No matching case studies found
            </h3>
            <p className="text-secondary" style={{ marginBottom: '1.25rem' }}>
              No concept projects matched &ldquo;{searchQuery}&rdquo; in {activeCategory}.
            </p>
            <Button variant="secondary" size="sm" onClick={clearFilters}>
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
                  asymmetric={activeCategory === 'All' && !searchQuery}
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

            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>
                {previewProject.subtitle}
              </h3>
              <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                {previewProject.overview}
              </p>
            </div>

            <div>
              <div className="mono text-secondary" style={{ fontSize: '0.72rem', marginBottom: '0.5rem' }}>
                KEY FRONTEND FEATURES
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: 'var(--text-sm)' }}>
                {previewProject.mainFeatures.map((feat) => (
                  <li key={feat} style={{ color: 'var(--text-secondary)' }}>
                    • {feat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="tag-list">
              {previewProject.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem' }}>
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
