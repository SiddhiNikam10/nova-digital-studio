import { Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/projects';

export function ProjectFilter({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  resultCount,
  totalCount
}) {
  return (
    <div className="work-controls">
      <div className="filter-group" role="group" aria-label="Filter projects by category">
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
              aria-pressed={isActive}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flexWrap: 'wrap' }}>
        <div className="search-box">
          <Search size={16} className="search-box__icon" aria-hidden="true" />
          <label htmlFor="project-search-input" className="sr-only">
            Search projects by title, stack, or keyword
          </label>
          <input
            id="project-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects or stack..."
            className="search-box__input"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="search-box__clear"
              aria-label="Clear project search"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        <span className="mono text-secondary" style={{ fontSize: '0.76rem' }} aria-live="polite">
          {resultCount}/{totalCount} SHOWN
        </span>
      </div>
    </div>
  );
}
