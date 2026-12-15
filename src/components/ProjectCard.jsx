import { motion } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import { Button } from './Button';
import { ProjectArtwork } from './ProjectArtwork';

export function ProjectCard({ project, onQuickPreview, asymmetric = false }) {
  const spanClass = asymmetric
    ? project.span === 'featured'
      ? 'project-card--featured'
      : 'project-card--compact'
    : '';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28 }}
      className={`project-card ${spanClass}`}
    >
      <div className="project-card__media">
        <ProjectArtwork type={project.artworkType} title={project.title} />

        <div className="project-card__overlay">
          <span className="badge badge--accent">CONCEPT · {project.year}</span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onQuickPreview(project)}
            aria-label={`Quick preview ${project.title}`}
          >
            <Eye size={14} aria-hidden="true" />
            <span>Quick Preview</span>
          </Button>
        </div>
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <div>
          <h3 className="project-card__title">{project.title}</h3>
          <p
            className="mono text-secondary"
            style={{ fontSize: '0.76rem', marginTop: '0.25rem' }}
          >
            {project.subtitle}
          </p>
        </div>

        <p className="project-card__desc">{project.overview}</p>

        <ul className="tag-list" aria-label={`${project.title} technology stack`}>
          {project.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-card__actions">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onQuickPreview(project)}
          >
            <Eye size={14} aria-hidden="true" />
            <span>Quick Preview</span>
          </Button>

          <Button variant="primary" size="sm" to={`/projects/${project.slug}`}>
            <span>View Case Study</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
