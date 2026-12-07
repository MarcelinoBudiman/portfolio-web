import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from '../data/portfolio';

export function ChronicleChapter() {
  return (
    <section className="chapter-chronicle" aria-labelledby="chronicle-heading">
      <header className="chapter-header">
        <p className="eyebrow">Chapter III / Experience & Education</p>
        <h1 id="chronicle-heading" className="chapter-title">
          The Chronicle
        </h1>
        <p className="chapter-lede">
          Career timeline across telco iOS engineering, consumer product teams, Apple Developer Academy, and peer mentorship.
        </p>
      </header>

      <ol className="timeline-list">
        {EXPERIENCES.map((exp) => (
          <li key={exp.id} className="timeline-entry">
            <div className="timeline-rail" aria-hidden="true">
              <span className="timeline-node" />
            </div>

            <div className="timeline-content">
              <div className="timeline-head">
                <div>
                  <h2 className="timeline-role">{exp.role}</h2>
                  <p className="timeline-org">
                    {exp.organization} / {exp.location}
                  </p>
                </div>
                <span className="timeline-period">{exp.period}</span>
              </div>

              <p className="timeline-summary">{exp.summary}</p>

              <ul className="highlight-list compact">
                {exp.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="token-list">
                {exp.stack.map((tech) => (
                  <span key={tech} className="mono-token">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="chronicle-lower">
        <article className="editorial-panel" aria-labelledby="education-heading">
          <p className="eyebrow">Academic Foundation</p>
          <h2 id="education-heading" className="section-heading">
            {EDUCATION.institution}
          </h2>
          <p className="edu-degree">
            {EDUCATION.degree} / {EDUCATION.period}
          </p>
          <div className="edu-badges">
            <span className="mono-token">GPA {EDUCATION.gpa}</span>
            <span className="mono-token">{EDUCATION.highlight}</span>
          </div>
          <p className="edu-focus">{EDUCATION.focus}</p>

          <h3 className="subheading">Leadership & Community</h3>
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
                  {cert.issuer} / {cert.period}
                </p>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Verify credential on Udemy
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
