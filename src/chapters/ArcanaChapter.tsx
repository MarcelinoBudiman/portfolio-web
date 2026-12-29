import { CRAFT_PILLARS, OPEN_SOURCE_AI_SKILLS } from '../data/portfolio';
import type { ChapterId } from '../types/portfolio';

interface ArcanaChapterProps {
  onNavigate: (chapter: ChapterId) => void;
}

export function ArcanaChapter({ onNavigate }: ArcanaChapterProps) {
  return (
    <section className="chapter-arcana" aria-labelledby="arcana-heading">
      <header className="chapter-header editorial-header">
        <div className="eyebrow-row">
          <span className="band-dash" aria-hidden="true" />
          <p className="eyebrow">Chapter IV &middot; The Arcana</p>
          <span className="band-dash" aria-hidden="true" />
        </div>
        <h1 id="arcana-heading" className="chapter-title">
          Skills
        </h1>
        <p className="chapter-lede">
          Core tools and engineering habits I rely on to ship calm, resilient iOS apps and open-source AI workflows.
        </p>
      </header>

      <div className="arcana-tree-grid">
        {CRAFT_PILLARS.map((pillar, index) => (
          <article key={pillar.id} className="arcana-tree-branch">
            <div className="arcana-branch-head">
              <span className="arcana-index">0{index + 1}</span>
              <div>
                <h2 className="arcana-title">{pillar.title}</h2>
                <p className="arcana-practice">{pillar.oneLiner}</p>
              </div>
            </div>

            <div className="arcana-stem" aria-hidden="true" />

            <div className="arcana-skill-grid" role="list" aria-label={`${pillar.title} tools`}>
              {pillar.tools.map((tool) => (
                <div key={tool} className="arcana-skill-tile" role="listitem">
                  <span className="arcana-skill-dot" aria-hidden="true" />
                  <span className="arcana-skill-name">{tool}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      <section className="ai-skills-teaser" aria-labelledby="arcana-ai-skills-heading">
        <div className="band-header">
          <span className="band-dash" aria-hidden="true" />
          <p className="band-label">Public AI Agent Skills on GitHub</p>
          <span className="band-dash" aria-hidden="true" />
        </div>

        <div className="ai-skills-teaser-head">
          <div>
            <h2 id="arcana-ai-skills-heading" className="section-heading">
              Shared Open-Source AI Skills
            </h2>
            <p className="chapter-lede">
              Reusable agent runbooks published openly on GitHub under the MIT license.
            </p>
          </div>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate('forge')}
          >
            <span>Explore AI Lab</span>
            <span aria-hidden="true">&#8594;</span>
          </button>
        </div>

        <div className="ai-skills-grid">
          {OPEN_SOURCE_AI_SKILLS.map((skill) => (
            <article key={skill.id} className="ai-skill-card">
              <div className="ai-skill-card-head">
                <div className="card-index-row">
                  <span className="status-badge status-live">
                    {skill.stars ? `${skill.stars} stars on GitHub` : 'Open Source'}
                  </span>
                  {skill.forks ? (
                    <span className="period-pill">{skill.forks} forks</span>
                  ) : (
                    <span className="period-pill">{skill.license}</span>
                  )}
                </div>
                <h3 className="archive-title">{skill.name}</h3>
                <p className="archive-sub">{skill.tagline}</p>
              </div>
              <p className="archive-summary">{skill.summary}</p>
              <div className="forge-links">
                <a
                  href={skill.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  View on GitHub &#8599;
                </a>
                <a
                  href={skill.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  1-Click Copy Page &#8599;
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
