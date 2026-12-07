import { CRAFT_PILLARS } from '../data/portfolio';

export function ArcanaChapter() {
  return (
    <section className="chapter-arcana" aria-labelledby="arcana-heading">
      <header className="chapter-header">
        <p className="eyebrow">Chapter IV · Craft & Stack</p>
        <h1 id="arcana-heading" className="chapter-title">
          The Arcana
        </h1>
        <p className="chapter-lede">
          Core tools and engineering habits I rely on to ship calm, resilient iOS apps.
        </p>
      </header>

      <div className="arcana-grid">
        {CRAFT_PILLARS.map((pillar, index) => (
          <article key={pillar.id} className="arcana-pillar">
            <span className="arcana-index">0{index + 1}</span>
            <h2 className="arcana-title">{pillar.title}</h2>
            <p className="arcana-practice">{pillar.oneLiner}</p>
            <div className="token-list">
              {pillar.tools.map((tool) => (
                <span key={tool} className="skill-pill">
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
