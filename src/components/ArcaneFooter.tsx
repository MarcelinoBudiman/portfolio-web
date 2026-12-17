import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolio';
import type { ChapterId, ThemeMode } from '../types/portfolio';

interface ArcaneFooterProps {
  activeChapter: ChapterId;
  theme: ThemeMode;
  motionPaused: boolean;
  onNavigate: (chapter: ChapterId) => void;
}

export function ArcaneFooter({
  activeChapter,
  theme,
  motionPaused,
  onNavigate,
}: ArcaneFooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const footer = footerRef.current;
    if (!canvas || !footer) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let isVisible = true;
    let lastFrame = 0;

    const spacing = 22;
    const dotSize = 2;
    let cols = 0;
    let rows = 0;
    let phases: Float32Array = new Float32Array(0);
    let speeds: Float32Array = new Float32Array(0);

    const goldRgb = theme === 'midnight' ? '230, 179, 90' : '138, 90, 18';
    const cyanRgb = theme === 'midnight' ? '92, 225, 230' : '13, 110, 122';

    const resize = () => {
      const rect = footer.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(rect.width / spacing) + 1;
      rows = Math.ceil(rect.height / spacing) + 1;
      const count = cols * rows;
      phases = new Float32Array(count);
      speeds = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        phases[i] = Math.random() * Math.PI * 2;
        speeds[i] = 0.015 + Math.random() * 0.035;
      }
      draw(0);
    };

    const draw = (step: number) => {
      const width = canvas.width / Math.min(window.devicePixelRatio || 1, 2);
      const height = canvas.height / Math.min(window.devicePixelRatio || 1, 2);
      ctx.clearRect(0, 0, width, height);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          if (step > 0) {
            phases[idx] += speeds[idx];
          }
          const wave = (Math.sin(phases[idx]) + 1) * 0.5;
          const alpha = 0.04 + wave * (theme === 'midnight' ? 0.19 : 0.14);
          const isCyan = (r * 7 + c * 13) % 11 === 0;
          ctx.fillStyle = `rgba(${isCyan ? cyanRgb : goldRgb}, ${alpha.toFixed(3)})`;
          ctx.fillRect(c * spacing, r * spacing, dotSize, dotSize);
        }
      }
    };

    const tick = (now: number) => {
      if (!isVisible || motionPaused || reducedMotion) return;
      if (now - lastFrame >= 42) {
        lastFrame = now;
        draw(1);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    resize();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        window.cancelAnimationFrame(rafId);
        if (isVisible && !motionPaused && !reducedMotion) {
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(footer);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(footer);

    if (!motionPaused && !reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [motionPaused, theme]);

  const onOwlery = activeChapter === 'owlery';

  return (
    <footer ref={footerRef} className="site-footer arcane-footer">
      <canvas
        ref={canvasRef}
        className="arcane-footer-canvas"
        aria-hidden="true"
      />
      <div className="arcane-footer-inner">
        <div className="arcane-footer-cta">
          <div className="arcane-footer-copy">
            <span className="availability-pill">
              <span className="availability-dot" aria-hidden="true" />
              Available for impactful iOS roles &amp; product builds
            </span>
            <h2 className="arcane-footer-heading">
              Let&apos;s build something resilient together.
            </h2>
          </div>

          {onOwlery ? (
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="foot-big-cta"
            >
              <span>Message on WhatsApp</span>
              <span className="foot-big-arrow" aria-hidden="true">
                &#8599;
              </span>
            </a>
          ) : (
            <button
              type="button"
              className="foot-big-cta"
              onClick={() => onNavigate('owlery')}
            >
              <span>Open The Owlery</span>
              <span className="foot-big-arrow" aria-hidden="true">
                &#8599;
              </span>
            </button>
          )}
        </div>

        <div className="footer-bottom-bar">
          <div className="footer-meta-col">
            <p className="footer-meta">
              {PROFILE.name} &middot; {PROFILE.role} &middot; {PROFILE.location}
            </p>
            <button
              type="button"
              className="footer-colophon-btn"
              onClick={() => onNavigate('forge')}
            >
              Built 100% via AI direction &middot; React 19, TypeScript, Vite, Framer Motion &#8594;
            </button>
          </div>
          <div className="footer-links" aria-label="Direct contact channels">
            <a href={PROFILE.whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
            <a href={PROFILE.phoneHref}>Phone</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
