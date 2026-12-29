import { useEffect, useRef, useState } from 'react';
import {
  AI_FORGE_INTRO,
  AI_FORGE_PROJECTS,
  OPEN_SOURCE_AI_SKILLS,
} from '../data/portfolio';
import type { ForgeProject, ForgeSlide, OpenSourceSkill } from '../types/portfolio';

interface ForgeChapterProps {
  motionPaused: boolean;
}

function AutoplayShowcaseVideo({
  src,
  poster,
  caption,
  motionPaused,
}: {
  src: string;
  poster: string;
  caption: string;
  motionPaused: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  // Defer downloading the MP4 until the card approaches the viewport
  useEffect(() => {
    const video = videoRef.current;
    if (!video || shouldLoad) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    loadObserver.observe(video);
    return () => loadObserver.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (motionPaused || reducedMotion || userPaused) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible) {
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [motionPaused, userPaused, shouldLoad]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!shouldLoad) {
      setShouldLoad(true);
      setUserPaused(false);
      return;
    }
    if (video.paused) {
      setUserPaused(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <figure className="forge-video-frame">
      <div className="forge-video-stage">
        <video
          ref={videoRef}
          src={shouldLoad ? src : undefined}
          poster={poster}
          muted={isMuted}
          loop
          playsInline
          preload={shouldLoad ? 'auto' : 'none'}
          className="forge-video"
          aria-label={caption}
        />
        <div className="forge-video-controls">
          <button
            type="button"
            className="forge-media-btn"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${caption}` : `Play ${caption}`}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="forge-media-btn"
            onClick={toggleMute}
            aria-label={isMuted ? `Unmute ${caption}` : `Mute ${caption}`}
          >
            {isMuted ? 'Sound Off' : 'Sound On'}
          </button>
        </div>
      </div>
      <figcaption className="forge-media-caption">{caption}</figcaption>
    </figure>
  );
}

function RobloxSlideshow({
  slides,
  motionPaused,
}: {
  slides: ForgeSlide[];
  motionPaused: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (motionPaused || hovered || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [motionPaused, hovered, slides.length]);

  const activeSlide = slides[activeIndex] ?? slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      className="forge-slideshow"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="forge-slide-stage">
        <img
          src={activeSlide.src}
          alt={activeSlide.title}
          className="forge-slide-img"
          loading="lazy"
        />
        <div className="forge-slide-nav">
          <button
            type="button"
            className="forge-slide-arrow"
            onClick={handlePrev}
            aria-label="Previous Spirit Forge slide"
          >
            &#8592;
          </button>
          <span className="forge-slide-counter" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(slides.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="forge-slide-arrow"
            onClick={handleNext}
            aria-label="Next Spirit Forge slide"
          >
            &#8594;
          </button>
        </div>
      </div>

      <div className="forge-slide-meta">
        <strong className="forge-slide-title">{activeSlide.title}</strong>
        <p className="forge-slide-caption">{activeSlide.caption}</p>
      </div>

      <div className="forge-thumb-strip" role="tablist" aria-label="Spirit Forge gallery slides">
        {slides.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            className={`forge-thumb-btn${idx === activeIndex ? ' is-active' : ''}`}
            onClick={() => setActiveIndex(idx)}
            title={slide.title}
          >
            <img src={slide.src} alt="" className="forge-thumb-img" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

function ForgeProjectLinks({ project }: { project: ForgeProject }) {
  if (!project.links || project.links.length === 0) {
    return project.availabilityNote ? (
      <p className="availability-note">{project.availabilityNote}</p>
    ) : null;
  }

  return (
    <div className="forge-links">
      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={link.primary ? 'btn-primary' : 'btn-secondary'}
        >
          <span>{link.label}</span>
          <span aria-hidden="true">&#8599;</span>
        </a>
      ))}
    </div>
  );
}

function OpenSourceSkillCard({ skill }: { skill: OpenSourceSkill }) {
  const [copied, setCopied] = useState(false);

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText(skill.installCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article
      className={`ai-skill-card${skill.featured ? ' ai-skill-card-featured' : ''}`}
      aria-labelledby={`skill-${skill.id}-title`}
    >
      <div className="ai-skill-card-head">
        <div className="card-index-row">
          {skill.stars ? (
            <span className="status-badge status-live" aria-label={`${skill.stars} stars on GitHub`}>
              &#9733; {skill.stars} stars
            </span>
          ) : (
            <span className="status-badge status-live">Open Source</span>
          )}
          {skill.forks ? (
            <span className="period-pill">{skill.forks} forks</span>
          ) : null}
          <span className="period-pill">{skill.license} License</span>
        </div>
        <h3 id={`skill-${skill.id}-title`} className="flagship-title">
          {skill.name}
        </h3>
        <p className="flagship-subtitle">{skill.tagline}</p>
      </div>

      <p className="flagship-summary">{skill.summary}</p>

      <details className="deep-dive" open={skill.featured}>
        <summary>What is inside this skill</summary>
        <ul className="highlight-list compact">
          {skill.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </details>

      <div className="install-command-strip">
        <span className="install-command-text">{skill.installCommand}</span>
        <button
          type="button"
          className="btn-secondary install-copy-btn"
          onClick={handleCopyInstall}
        >
          {copied ? 'Copied!' : 'Copy install'}
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? `Copied install command for ${skill.name}.` : ''}
        </span>
      </div>

      <div className="token-list">
        {skill.tags.map((tag) => (
          <span key={tag} className="skill-pill">
            {tag}
          </span>
        ))}
      </div>

      <div className="forge-card-foot">
        <div className="forge-links">
          <a
            href={skill.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span>View on GitHub</span>
            <span aria-hidden="true">&#8599;</span>
          </a>
          <a
            href={skill.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <span>Open Skill Page</span>
            <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function ForgeChapter({ motionPaused }: ForgeChapterProps) {
  const featured = AI_FORGE_PROJECTS.find((p) => p.featured);
  const videoProjects = AI_FORGE_PROJECTS.filter((p) => p.video);
  const slideshowProject = AI_FORGE_PROJECTS.find((p) => p.slides);
  const utilityProjects = AI_FORGE_PROJECTS.filter(
    (p) => !p.featured && !p.video && !p.slides
  );

  return (
    <section className="chapter-forge" aria-labelledby="forge-heading">
      <header className="chapter-header editorial-header">
        <div className="eyebrow-row">
          <span className="band-dash" aria-hidden="true" />
          <p className="eyebrow">{AI_FORGE_INTRO.eyebrow}</p>
          <span className="band-dash" aria-hidden="true" />
        </div>
        <h1 id="forge-heading" className="chapter-title">
          {AI_FORGE_INTRO.title}
        </h1>
        <p className="forge-manifesto-headline">{AI_FORGE_INTRO.headline}</p>
        <p className="chapter-lede">{AI_FORGE_INTRO.lede}</p>

        <dl className="forge-pillars" aria-label="AI-directed engineering highlights">
          {AI_FORGE_INTRO.pillars.map((pillar) => (
            <div key={pillar.label} className="forge-pillar-item">
              <dt className="forge-pillar-value">{pillar.value}</dt>
              <dd className="forge-pillar-label">{pillar.label}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="forge-section ai-skills-section" aria-labelledby="open-source-skills-heading">
        <div className="band-header">
          <span className="band-dash" aria-hidden="true" />
          <p className="band-label">Open-Source AI Skills on GitHub</p>
          <span className="band-dash" aria-hidden="true" />
        </div>
        <h2 id="open-source-skills-heading" className="section-heading ai-skills-heading">
          Public Agent Skills &amp; Workflows
        </h2>
        <div className="ai-skills-grid">
          {OPEN_SOURCE_AI_SKILLS.map((skill) => (
            <OpenSourceSkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>

      {featured && (
        <article className="flagship-spread forge-meta-card" aria-labelledby="forge-meta-title">
          <div className="flagship-top">
            <div>
              <div className="card-index-row">
                <span className="card-index">{featured.index}</span>
                <span className="status-badge status-live">{featured.statusLabel}</span>
              </div>
              <h2 id="forge-meta-title" className="flagship-title">
                {featured.name}
              </h2>
              <p className="flagship-subtitle">{featured.category}</p>
            </div>
            <ForgeProjectLinks project={featured} />
          </div>

          <p className="flagship-summary">{featured.summary}</p>

          <details className="deep-dive" open>
            <summary>How I directed AI to build this site</summary>
            <ul className="highlight-list compact">
              {featured.processNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </details>

          <div className="token-list">
            {featured.stack.map((tech) => (
              <span key={tech} className="skill-pill">
                {tech}
              </span>
            ))}
          </div>
        </article>
      )}

      {videoProjects.length > 0 && (
        <div className="forge-section">
          <div className="band-header">
            <span className="band-dash" aria-hidden="true" />
            <p className="band-label">Automated AI Video &amp; Workflow Channels</p>
            <span className="band-dash" aria-hidden="true" />
          </div>

          <div className="forge-video-grid">
            {videoProjects.map((project) => (
              <article key={project.id} className="forge-video-card">
                <div className="forge-card-top">
                  <div className="card-index-row">
                    <span className="card-index">{project.index}</span>
                    <span className="status-badge status-live">{project.statusLabel}</span>
                  </div>
                  <h2 className="archive-title">{project.name}</h2>
                  <p className="archive-sub">{project.category}</p>
                </div>

                {project.video && (
                  <AutoplayShowcaseVideo
                    src={project.video.src}
                    poster={project.video.poster}
                    caption={project.video.caption}
                    motionPaused={motionPaused}
                  />
                )}

                <p className="archive-summary">{project.summary}</p>

                <ul className="highlight-list compact forge-notes">
                  {project.processNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>

                <div className="token-list">
                  {project.stack.map((tech) => (
                    <span key={tech} className="skill-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="forge-card-foot">
                  <ForgeProjectLinks project={project} />
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {slideshowProject && slideshowProject.slides && (
        <div className="forge-section">
          <div className="band-header">
            <span className="band-dash" aria-hidden="true" />
            <p className="band-label">Game Architecture &amp; Asset Pipeline</p>
            <span className="band-dash" aria-hidden="true" />
          </div>

          <article className="forge-slideshow-card" aria-labelledby="spirit-forge-title">
            <div className="forge-slideshow-copy">
              <div className="card-index-row">
                <span className="card-index">{slideshowProject.index}</span>
                <span className="status-badge">{slideshowProject.statusLabel}</span>
              </div>
              <h2 id="spirit-forge-title" className="flagship-title">
                {slideshowProject.name}
              </h2>
              <p className="flagship-subtitle">{slideshowProject.category}</p>
              <p className="forge-body-copy">{slideshowProject.summary}</p>

              <ul className="highlight-list compact forge-notes">
                {slideshowProject.processNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>

              <div className="token-list">
                {slideshowProject.stack.map((tech) => (
                  <span key={tech} className="skill-pill">
                    {tech}
                  </span>
                ))}
              </div>

              {slideshowProject.availabilityNote && (
                <p className="availability-note forge-avail">
                  {slideshowProject.availabilityNote}
                </p>
              )}
            </div>

            <RobloxSlideshow
              slides={slideshowProject.slides}
              motionPaused={motionPaused}
            />
          </article>
        </div>
      )}

      {utilityProjects.length > 0 && (
        <div className="forge-section">
          <div className="band-header">
            <span className="band-dash" aria-hidden="true" />
            <p className="band-label">Web Micro-Utilities</p>
            <span className="band-dash" aria-hidden="true" />
          </div>

          <div className="forge-utility-grid">
            {utilityProjects.map((project) => (
              <article key={project.id} className="archive-card">
                <div className="archive-card-head">
                  <div className="card-index-row">
                    <span className="card-index">{project.index}</span>
                    <span className="status-badge">{project.statusLabel}</span>
                  </div>
                </div>
                <h2 className="archive-title">{project.name}</h2>
                <p className="archive-sub">{project.category}</p>
                <p className="archive-summary">{project.summary}</p>

                <ul className="highlight-list compact forge-notes">
                  {project.processNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>

                <div className="token-list">
                  {project.stack.map((tech) => (
                    <span key={tech} className="skill-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="archive-card-foot">
                  <ForgeProjectLinks project={project} />
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
