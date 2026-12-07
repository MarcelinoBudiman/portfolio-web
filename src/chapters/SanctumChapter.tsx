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
            {PROFILE.role} / {PROFILE.location}
          </p>
          <h1 id="sanctum-heading" className="sanctum-title">
            {PROFILE.name}
          </h1>
          <p className="sanctum-lead">{PROFILE.headline}</p>
          <p className="sanctum-intro">{PROFILE.intro}</p>

          <div className="sanctum-actions">
            <button type="button" className="btn-primary" onClick={onStartTour}>
              Start the Owl Tour
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onNavigate('grimoire')}
            >
              Inspect the Grimoire
            </button>
          </div>
        </div>

        <div className="sanctum-perch">
          <div className="perch-stage">
            <span className="perch-tag">Companion Guide / Oculus</span>
            <OculusOwl
              mood={mood}
              size={208}
              motionPaused={motionPaused}
              onPoke={onPokeOwl}
            />
            <p className="perch-caption">
              Click Oculus for a study note, or pick a chapter spell below.
            </p>
          </div>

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
      </div>

      <dl className="proof-strip" aria-label="Verified engineering highlights">
        {PROFILE.proofMetrics.map((metric) => (
          <div key={metric.label} className="proof-item">
            <dt className="proof-value">{metric.value}</dt>
            <dd className="proof-label">{metric.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
