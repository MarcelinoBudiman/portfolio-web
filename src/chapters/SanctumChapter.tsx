import { useEffect, useState } from 'react';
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

const ROLE_CYCLE = [
  'iOS Developer at PT XL Axiata TBK',
  'SwiftUI & UIKit Craftsperson',
  'Apple Developer Academy Graduate',
];

const OUTER_ORBIT_SIGILS = ['Swift', 'SwiftUI', 'UIKit', 'RxSwift'];
const INNER_ORBIT_SIGILS = ['Combine', 'Lottie', '3rd Party SDK', 'MVVM'];

const ORG_MARQUEE: { name: string; tag: string; current?: boolean }[] = [
  { name: 'PT XL Axiata TBK', tag: 'AXISNet iOS', current: true },
  { name: 'PT Healstation Indonesia', tag: 'Bgle & Caffeine Store' },
  { name: 'Apple Developer Academy', tag: 'BINUS Cohort' },
  { name: 'BINUS University', tag: 'B.Sc. CS · 3.65 GPA' },
];

const CRAFT_MARQUEE = [
  'Swift',
  'SwiftUI',
  'UIKit',
  'RxSwift',
  'Combine',
  '3rd Party SDK Integration',
  'Lottie',
  'MVVM',
  'Unit Tests',
  'Flutter Host',
];

export function SanctumChapter({
  mood,
  motionPaused,
  onStartTour,
  onNavigate,
  onPokeOwl,
}: SanctumChapterProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const portalChapters = CHAPTERS.filter((c) => c.id !== 'sanctum');

  useEffect(() => {
    if (motionPaused) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_CYCLE.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [motionPaused]);

  return (
    <section
      className={`chapter-sanctum${motionPaused ? ' is-motion-paused' : ''}`}
      aria-labelledby="sanctum-heading"
    >
      <div className="sanctum-hero">
        <div className="sanctum-copy">
          <div className="role-cycle-pill" aria-live="polite">
            <span className="role-cycle-dot" aria-hidden="true" />
            <span key={roleIndex} className="role-cycle-text">
              {ROLE_CYCLE[roleIndex]}
            </span>
          </div>

          <p className="eyebrow">
            {PROFILE.role} &middot; {PROFILE.location}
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
            <span aria-hidden="true">&middot;</span>
            <a href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a>
            <span aria-hidden="true">&middot;</span>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <span aria-hidden="true">&middot;</span>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="sanctum-orbital-wrap">
          <div
            className="arcane-orbit"
            aria-label="Oculus companion surrounded by core iOS craft tools"
          >
            <div className="orbit-ring orbit-ring-outer" aria-hidden="true">
              {OUTER_ORBIT_SIGILS.map((sigil, idx) => (
                <span
                  key={sigil}
                  className={`orbit-node orbit-node-outer-${idx + 1}`}
                >
                  <span className="orbit-badge">{sigil}</span>
                </span>
              ))}
            </div>

            <div className="orbit-ring orbit-ring-inner" aria-hidden="true">
              {INNER_ORBIT_SIGILS.map((sigil, idx) => (
                <span
                  key={sigil}
                  className={`orbit-node orbit-node-inner-${idx + 1}`}
                >
                  <span className="orbit-badge orbit-badge-subtle">{sigil}</span>
                </span>
              ))}
            </div>

            <div className="orbit-core">
              <span className="orbit-pulse" aria-hidden="true" />
              <OculusOwl
                mood={mood}
                size={132}
                motionPaused={motionPaused}
                onPoke={onPokeOwl}
              />
            </div>
          </div>
          <p className="orbital-caption">Tap Oculus for a quick note</p>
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

      <div className="editorial-band marquee-band" aria-label="Organizations and iOS craft">
        <div className="band-header">
          <span className="band-dash" aria-hidden="true" />
          <p className="band-label">Trusted teams &amp; core iOS stack</p>
          <span className="band-dash" aria-hidden="true" />
        </div>

        <div className="marquee-viewport">
          <div className="marquee-track">
            {[...ORG_MARQUEE, ...ORG_MARQUEE].map((org, idx) => (
              <div
                key={`${org.name}-${idx}`}
                className={`marquee-card${org.current ? ' marquee-card-now' : ''}`}
                aria-hidden={idx >= ORG_MARQUEE.length}
              >
                <span className="marquee-org-name">{org.name}</span>
                <span className="marquee-org-tag">
                  {org.current && <span className="now-dot" aria-hidden="true" />}
                  {org.current ? 'Current' : org.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-viewport">
          <div className="marquee-track marquee-track-rev">
            {[...CRAFT_MARQUEE, ...CRAFT_MARQUEE].map((tool, idx) => (
              <span
                key={`${tool}-${idx}`}
                className="marquee-tool-pill"
                aria-hidden={idx >= CRAFT_MARQUEE.length}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="portal-band">
        <div className="band-header">
          <span className="band-dash" aria-hidden="true" />
          <p className="band-label">Jump straight to a chapter</p>
          <span className="band-dash" aria-hidden="true" />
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
              <span className="portal-arrow" aria-hidden="true">
                &#8594;
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
