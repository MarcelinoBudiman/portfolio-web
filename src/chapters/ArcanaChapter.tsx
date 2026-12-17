import { CRAFT_PILLARS } from '../data/portfolio';

export function ArcanaChapter() {
  return (
    <section className="chapter-arcana" aria-labelledby="arcana-heading">
      <header className="chapter-header editorial-header">
        <div className="eyebrow-row">
          <span className="band-dash" aria-hidden="true" />
          <p className="eyebrow">Chapter IV &middot; Craft &amp; Stack</p>
          <span className="band-dash" aria-hidden="true" />
        </div>
        <h1 id="arcana-heading" className="chapter-title">
          The Arcana
        </h1>
        <p className="chapter-lede">
          Core tools and engineering habits I rely on to ship calm, resilient iOS apps.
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
    </section>
  );
}
