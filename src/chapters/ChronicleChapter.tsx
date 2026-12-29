import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from '../data/portfolio';

const ORG_MONOGRAMS: Record<string, string> = {
  'xl-axiata': 'XL',
  healstation: 'HS',
  'apple-academy': 'AA',
  'binus-mentor': 'BN',
};

export function ChronicleChapter() {
  return (
    <section className="chapter-chronicle" aria-labelledby="chronicle-heading">
      <header className="chapter-header editorial-header">
        <div className="eyebrow-row">
          <span className="band-dash" aria-hidden="true" />
          <p className="eyebrow">Chapter III &middot; The Chronicle</p>
          <span className="band-dash" aria-hidden="true" />
        </div>
        <h1 id="chronicle-heading" className="chapter-title">
          Experience
        </h1>
        <p className="chapter-lede">
          Four years of native iOS engineering, product teams, and community mentorship.
        </p>
      </header>

      <ol className="editorial-experience-list">
        {EXPERIENCES.map((exp, idx) => {
          const isCurrent = exp.period.toLowerCase().includes('present');
          const monogram = ORG_MONOGRAMS[exp.id] ?? exp.organization.slice(0, 2).toUpperCase();

          return (
            <li
              key={exp.id}
              className={`experience-row${isCurrent ? ' experience-row-current' : ''}`}
            >
              <div className="experience-badge-col">
                <span className="org-monogram" aria-hidden="true">
                  {monogram}
                </span>
                <span className="experience-index">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="experience-body">
                <div className="timeline-head">
                  <div>
                    <h2 className="timeline-role">{exp.role}</h2>
                    <p className="timeline-org">
                      {exp.organization} &middot; {exp.location}
                    </p>
                  </div>
                  <div className="experience-pills">
                    {isCurrent && (
                      <span className="current-pill">
                        <span className="now-dot" aria-hidden="true" />
                        Current
                      </span>
                    )}
                    <span className="period-pill">{exp.period}</span>
                  </div>
                </div>

                <p className="experience-summary">{exp.summary}</p>

                <ul className="highlight-list compact">
                  {exp.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="token-list">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="skill-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="chronicle-lower">
        <article className="editorial-panel" aria-labelledby="education-heading">
          <p className="eyebrow">Education</p>
          <h2 id="education-heading" className="section-heading">
            {EDUCATION.institution}
          </h2>
          <p className="edu-degree">
            {EDUCATION.degree} &middot; {EDUCATION.period}
          </p>
          <div className="edu-badges">
            <span className="skill-pill">GPA {EDUCATION.gpa}</span>
            <span className="skill-pill">{EDUCATION.highlight}</span>
            <span className="skill-pill">{EDUCATION.focus}</span>
          </div>
          <ul className="highlight-list compact">
            {EDUCATION.activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </article>

        <article className="editorial-panel" aria-labelledby="certifications-heading">
          <p className="eyebrow">Credentials</p>
          <h2 id="certifications-heading" className="section-heading">
            Certifications
          </h2>
          <ul className="cert-list">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.title} className="cert-item">
                <h3>{cert.title}</h3>
                <p className="cert-meta">
                  {cert.issuer} &middot; {cert.period}
                </p>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Verify on Udemy &#8599;
                  </a>
                )}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
