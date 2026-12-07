import { CHAPTERS, PROFILE } from '../data/portfolio';
import type { ChapterId } from '../types/portfolio';
import { OculusOwl, type OwlMood } from '../components/OculusOwl';

interface SanctumChapterProps {
  mood: OwlMood;
  motionPaused: boolean;
  onStartTour: () => void;
  onNavigate: (chapter: ChapterId) => void;
  onPokeOwl: () => void;
}

export function SanctumChapter({
  mood,
  motionPaused,
  onStartTour,
  onNavigate,
  onPokeOwl,
}: SanctumChapterProps) {
  const portalChapters = CHAPTERS.filter((c) => c.id !== 'sanctum');

  return (
    <section className="chapter-sanctum" aria-labelledby="sanctum-heading">
      <div className="sanctum-hero">
        <div className="sanctum-copy">
          <p className="eyebrow">
            {PROFILE.role} · {PROFILE.location}
          </p>
          <h1 id="sanctum-heading" className="sanctum-title">
            {PROFILE.name}
          </h1>
          <p className="sanctum-lead">{PROFILE.headline}</p>
          <p className="sanctum-intro">{PROFILE.intro}</p>

          <div className="sanctum-actions">
            <button type="button" className="btn-primary" onClick={onStartTour}>
              Walk with Oculus
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onNavigate('grimoire')}
            >
              See Shipped Apps
            </button>
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              WhatsApp Me
            </a>
          </div>

          <div className="quick-channels" aria-label="Direct contact channels">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <span aria-hidden="true">·</span>
            <a href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a>
            <span aria-hidden="true">·</span>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="sanctum-mobile-owl">
          <OculusOwl
            mood={mood}
            size={140}
            motionPaused={motionPaused}
            onPoke={onPokeOwl}
          />
          <p className="mobile-owl-hint">Tap Oculus for a quick note</p>
        </div>
      </div>

      <dl className="proof-strip" aria-label="Key milestones">
        {PROFILE.proofMetrics.map((metric) => (
          <div key={metric.label} className="proof-item">
            <dt className="proof-value">{metric.value}</dt>
            <dd className="proof-label">{metric.label}</dd>
          </div>
        ))}
      </dl>

      <div className="portal-band">
        <p className="portal-band-label">Jump straight to a chapter</p>
        <div className="portal-quicklist" aria-label="Chapter portals">
          {portalChapters.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              className="portal-pill"
              onClick={() => onNavigate(chapter.id)}
            >
              <span className="portal-roman">{chapter.roman}</span>
              <span className="portal-text">
                <strong>{chapter.label}</strong>
                <small>{chapter.spellName}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
