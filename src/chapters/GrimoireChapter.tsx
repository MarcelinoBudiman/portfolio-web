import { useMemo, useState } from 'react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectStatus } from '../types/portfolio';

type FilterValue = 'all' | ProjectStatus;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'live', label: 'App Store' },
  { value: 'case-study', label: 'Case Study' },
  { value: 'internal', label: 'Internal' },
];

export function GrimoireChapter() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [query, setQuery] = useState('');

  const featured = PROJECTS.find((p) => p.featured);
  const archive = useMemo(() => PROJECTS.filter((p) => !p.featured), []);

  const filteredArchive = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return archive.filter((project) => {
      const matchesStatus = filter === 'all' || project.status === filter;
      if (!matchesStatus) return false;
      if (!normalized) return true;
      const haystack = [
        project.name,
        project.subtitle,
        project.summary,
        ...project.stack,
        ...project.highlights,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [archive, filter, query]);

  const clearFilters = () => {
    setFilter('all');
    setQuery('');
  };

  return (
    <section className="chapter-grimoire" aria-labelledby="grimoire-heading">
      <header className="chapter-header">
        <p className="eyebrow">Chapter II / Selected iOS Work</p>
        <h1 id="grimoire-heading" className="chapter-title">
          The Grimoire
        </h1>
        <p className="chapter-lede">
          Production iOS applications shipped across telco scale, consumer launches, and Apple Developer Academy.
        </p>
      </header>

      {featured && (
        <article className="flagship-spread" aria-labelledby="flagship-title">
          <div className="flagship-top">
            <div>
              <span className="status-badge status-live">{featured.statusLabel}</span>
              <h2 id="flagship-title" className="flagship-title">
                {featured.name}
              </h2>
              <p className="flagship-subtitle">
                {featured.subtitle} / {featured.period}
              </p>
            </div>
            {featured.storeUrl && (
              <a
                href={featured.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {featured.storeLabel ?? 'View on App Store'}
              </a>
            )}
          </div>

          <div className="flagship-grid">
            <div className="flagship-narrative">
              <p className="flagship-summary">{featured.summary}</p>
              <div className="token-list" aria-label="Technologies used in AXISNet">
                {featured.stack.map((tech) => (
                  <span key={tech} className="mono-token">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <ul className="highlight-list">
              {featured.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      )}

      <div className="archive-section">
        <div className="archive-toolbar">
          <div>
            <h2 className="section-heading">Project Archive</h2>
            <p className="section-subcopy">
              Filter by release availability or search by framework.
            </p>
          </div>

          <div className="archive-controls">
            <div className="filter-group" role="group" aria-label="Filter projects by release status">
              {FILTERS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`filter-btn${filter === item.value ? ' is-active' : ''}`}
                  aria-pressed={filter === item.value}
                  onClick={() => setFilter(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <label className="search-field" htmlFor="grimoire-search">
              <span className="sr-only">Search projects by name or technology</span>
              <input
                id="grimoire-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SwiftUI, Combine, SCRUM..."
                className="search-input"
              />
            </label>
          </div>
        </div>

        {filteredArchive.length === 0 ? (
          <div className="empty-state" role="status">
            <p>No archived projects match your current filter and search terms.</p>
            <button type="button" className="btn-secondary" onClick={clearFilters}>
              Reset filters
            </button>
          </div>
        ) : (
          <div className="archive-rows">
            {filteredArchive.map((project) => (
              <article key={project.id} className="archive-row">
                <div className="archive-meta">
                  <span className={`status-badge status-${project.status}`}>
                    {project.statusLabel}
                  </span>
                  <h3 className="archive-title">{project.name}</h3>
                  <p className="archive-period">
                    {project.role} / {project.period}
                  </p>
                  {project.storeUrl && (
                    <a
                      href={project.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      {project.storeLabel}
                    </a>
                  )}
                  {project.availabilityNote && (
                    <p className="availability-note">{project.availabilityNote}</p>
                  )}
                </div>

                <div className="archive-detail">
                  <p className="archive-summary">{project.summary}</p>
                  <ul className="highlight-list compact">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="token-list">
                    {project.stack.map((tech) => (
                      <span key={tech} className="mono-token">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
