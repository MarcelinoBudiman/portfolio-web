import { useMemo, useState } from 'react';
import { AppScreenshotGallery, hasAppGallery } from '../components/AppScreenshotGallery';
import { PROJECTS } from '../data/portfolio';
import type { ProjectStatus } from '../types/portfolio';

type FilterValue = 'all' | ProjectStatus;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'live', label: 'App Store' },
  { value: 'case-study', label: 'Case Study' },
  { value: 'internal', label: 'Internal' },
];

interface GrimoireChapterProps {
  reducedMotion: boolean;
}

export function GrimoireChapter({ reducedMotion }: GrimoireChapterProps) {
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
      const haystack = [project.name, project.subtitle, project.summary, ...project.stack]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [archive, filter, query]);

  return (
    <section className="chapter-grimoire" aria-labelledby="grimoire-heading">
      <header className="chapter-header editorial-header">
        <div className="eyebrow-row">
          <span className="band-dash" aria-hidden="true" />
          <p className="eyebrow">Chapter II &middot; Shipped Work</p>
          <span className="band-dash" aria-hidden="true" />
        </div>
        <h1 id="grimoire-heading" className="chapter-title">
          The Grimoire
        </h1>
        <p className="chapter-lede">
          Real iOS apps shipped across telco scale, consumer launches, and Apple Developer Academy.
        </p>
      </header>

      {featured && (
        <article className="flagship-spread flagship-with-device" aria-labelledby="flagship-title">
          <div className="flagship-content-col">
            <div className="flagship-top">
              <div>
                <div className="card-index-row">
                  <span className="card-index">01</span>
                  <span className="status-badge status-live">{featured.statusLabel}</span>
                </div>
                <h2 id="flagship-title" className="flagship-title">
                  {featured.name}
                </h2>
                <p className="flagship-subtitle">
                  {featured.subtitle} &middot; {featured.period}
                </p>
              </div>
              {featured.storeUrl && (
                <a
                  href={featured.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>{featured.storeLabel ?? 'Open on App Store'}</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              )}
            </div>

            <p className="flagship-summary">{featured.summary}</p>

            {featured.metrics && (
              <div className="impact-tiles" aria-label="AXISNet production impact">
                {featured.metrics.map((m) => (
                  <div key={m.label} className="impact-tile">
                    <strong className="impact-value">{m.value}</strong>
                    <span className="impact-label">{m.label}</span>
                  </div>
                ))}
              </div>
            )}

            <ul className="highlight-list compact">
              {featured.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {featured.deepDive && (
              <details className="deep-dive">
                <summary>Read architecture & migration notes</summary>
                <ul className="highlight-list compact">
                  {featured.deepDive.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </details>
            )}

            <div className="token-list">
              {featured.stack.map((tech) => (
                <span key={tech} className="skill-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flagship-device-col">
            <AppScreenshotGallery projectId={featured.id} reducedMotion={reducedMotion} />
          </div>
        </article>
      )}

      <div className="archive-section">
        <div className="archive-toolbar">
          <div className="archive-heading-row">
            <h2 className="section-heading">More Shipped Apps</h2>
            <span className="project-count" aria-live="polite">
              {String(filteredArchive.length).padStart(2, '0')}{' '}
              {filteredArchive.length === 1 ? 'app' : 'apps'}
            </span>
          </div>

          <div className="archive-controls">
            <div className="filter-group" role="group" aria-label="Filter projects">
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
              <span className="sr-only">Search projects</span>
              <input
                id="grimoire-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SwiftUI, Combine..."
                className="search-input"
              />
            </label>
          </div>
        </div>

        {filteredArchive.length === 0 ? (
          <div className="empty-state" role="status">
            <p>No projects match that filter.</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          (() => {
            const indexed = filteredArchive.map((project, idx) => ({
              project,
              displayNum: String(idx + 2).padStart(2, '0'),
            }));

            // Asymmetric masonry cadence: long-short on row 1, short-long on row 2
            const leftCol =
              indexed.length === 4
                ? [indexed[0], indexed[3]]
                : indexed.filter((_, i) => i % 2 === 0);
            const rightCol =
              indexed.length === 4
                ? [indexed[1], indexed[2]]
                : indexed.filter((_, i) => i % 2 === 1);

            const renderCard = ({
              project,
              displayNum,
            }: {
              project: (typeof filteredArchive)[number];
              displayNum: string;
            }) => (
              <article key={project.id} className="archive-card">
                <div className="archive-card-head">
                  <div className="card-index-row">
                    <span className="card-index">{displayNum}</span>
                    <span className={`status-badge status-${project.status}`}>
                      {project.statusLabel}
                    </span>
                  </div>
                  <span className="archive-period">{project.period}</span>
                </div>

                <h3 className="archive-title">{project.name}</h3>
                <p className="archive-sub">{project.subtitle}</p>
                <p className="archive-summary">{project.summary}</p>

                {hasAppGallery(project.id) && (
                  <div className="archive-device-stage">
                    <AppScreenshotGallery projectId={project.id} reducedMotion={reducedMotion} />
                  </div>
                )}

                <div className="token-list">
                  {project.stack.map((tech) => (
                    <span key={tech} className="skill-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="archive-card-foot">
                  {project.storeUrl ? (
                    <a
                      href={project.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      {project.storeLabel}
                    </a>
                  ) : (
                    project.availabilityNote && (
                      <p className="availability-note">{project.availabilityNote}</p>
                    )
                  )}
                </div>
              </article>
            );

            return (
              <div
                className={`archive-masonry${rightCol.length === 0 ? ' is-single' : ''}`}
              >
                <div className="archive-masonry-col">{leftCol.map(renderCard)}</div>
                {rightCol.length > 0 && (
                  <div className="archive-masonry-col">{rightCol.map(renderCard)}</div>
                )}
              </div>
            );
          })()
        )}
      </div>
    </section>
  );
}
