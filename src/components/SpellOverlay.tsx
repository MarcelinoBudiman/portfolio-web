import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ChapterId } from '../types/portfolio';
import { CHAPTERS } from '../data/portfolio';
import type { SpellStage } from './FlyingOculus';

interface SpellOverlayProps {
  spellStage: SpellStage;
  pendingSpell: ChapterId | null;
  motionPaused: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export function SpellOverlay({
  spellStage,
  pendingSpell,
  motionPaused,
}: SpellOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isCasting = spellStage === 'casting' && pendingSpell !== null;
  const isStageActive = spellStage !== 'idle' && pendingSpell !== null;

  useEffect(() => {
    if (!isCasting || motionPaused) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const cx = width * 0.5;
    const cy = height * 0.44;
    const palette = ['#E6B35A', '#FFE29E', '#5CE1E6'];

    const particles: Particle[] = Array.from({ length: 44 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 44 + (Math.random() - 0.5) * 0.25;
      const speed = 2.6 + Math.random() * 5.4;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.8 + Math.random() * 2.8,
        alpha: 0.96,
        color: palette[idx % palette.length],
      };
    });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.alpha -= 0.022;
        if (p.alpha > 0.02) {
          alive = true;
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (alive) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [isCasting, motionPaused]);

  if (motionPaused) return null;

  const chapter = CHAPTERS.find((c) => c.id === pendingSpell);

  const stagePrompt =
    spellStage === 'flying-to-center'
      ? 'Oculus is taking flight... hold still a moment'
      : spellStage === 'raising-wand'
        ? 'Raising the lantern...'
        : chapter
          ? `Casting ${chapter.spellName}...`
          : '';

  return (
    <AnimatePresence>
      {isStageActive && chapter && (
        <motion.div
          className="spell-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="status"
          aria-live="assertive"
        >
          {isCasting && <canvas ref={canvasRef} className="spell-canvas" />}

          <div className="spell-center-stage">
            <AnimatePresence>
              {isCasting && (
                <motion.div
                  className="spell-sigil-stage"
                  initial={{ scale: 0.55, opacity: 0 }}
                  animate={{ scale: 1.12, opacity: 1 }}
                  exit={{ scale: 1.28, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                >
                  {pendingSpell === 'grimoire' && (
                    <svg viewBox="0 0 220 220" width="240" height="240" className="spell-svg">
                      <motion.circle
                        cx="110"
                        cy="110"
                        r="90"
                        stroke="#E6B35A"
                        strokeWidth="2.2"
                        strokeDasharray="10 6"
                        fill="none"
                        animate={{ rotate: 120 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                      />
                      <motion.polygon
                        points="110,30 180,150 40,150"
                        stroke="#5CE1E6"
                        strokeWidth="1.8"
                        fill="none"
                        animate={{ rotate: -90 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                      />
                      <circle cx="110" cy="110" r="46" stroke="#E6B35A" strokeWidth="1.5" fill="none" />
                    </svg>
                  )}

                  {pendingSpell === 'sanctum' && (
                    <svg viewBox="0 0 220 220" width="240" height="240" className="spell-svg">
                      <circle cx="110" cy="110" r="76" stroke="#E6B35A" strokeWidth="2.2" fill="none" />
                      <path
                        d="M110 20 L125 95 L200 110 L125 125 L110 200 L95 125 L20 110 L95 95 Z"
                        stroke="#FFE29E"
                        strokeWidth="1.8"
                        fill="rgba(230,179,90,0.14)"
                      />
                    </svg>
                  )}

                  {pendingSpell === 'chronicle' && (
                    <svg viewBox="0 0 260 150" width="270" height="150" className="spell-svg">
                      <motion.rect
                        x="20"
                        y="24"
                        width="220"
                        height="98"
                        rx="10"
                        stroke="#E6B35A"
                        strokeWidth="2.2"
                        fill="rgba(23,30,51,0.72)"
                        initial={{ scaleX: 0.1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.42, ease: 'easeOut' }}
                      />
                      <line x1="46" y1="56" x2="214" y2="56" stroke="#5CE1E6" strokeWidth="1.8" />
                      <line x1="46" y1="78" x2="188" y2="78" stroke="#E6B35A" strokeWidth="1.5" />
                      <line x1="46" y1="98" x2="160" y2="98" stroke="#E6B35A" strokeWidth="1.2" opacity="0.7" />
                    </svg>
                  )}

                  {pendingSpell === 'arcana' && (
                    <svg viewBox="0 0 240 180" width="250" height="180" className="spell-svg">
                      <path
                        d="M40 130 L92 58 L156 112 L202 44 M92 58 L156 54 L156 112"
                        stroke="#5CE1E6"
                        strokeWidth="2"
                        fill="none"
                      />
                      {[
                        [40, 130],
                        [92, 58],
                        [156, 54],
                        [156, 112],
                        [202, 44],
                      ].map(([cx, cy], idx) => (
                        <circle key={idx} cx={cx} cy={cy} r="6.5" fill="#E6B35A" stroke="#0F1424" strokeWidth="2" />
                      ))}
                    </svg>
                  )}

                  {pendingSpell === 'owlery' && (
                    <svg viewBox="0 0 200 200" width="220" height="220" className="spell-svg">
                      <circle cx="100" cy="100" r="68" stroke="#E6B35A" strokeWidth="2.5" fill="rgba(230,179,90,0.14)" />
                      <circle cx="100" cy="100" r="48" stroke="#5CE1E6" strokeWidth="1.5" strokeDasharray="5 4" fill="none" />
                      <path d="M74 86 L100 108 L126 86 M74 86 H126 V118 H74 Z" stroke="#F4EDE1" strokeWidth="2" fill="none" />
                    </svg>
                  )}

                  {pendingSpell === 'forge' && (
                    <svg viewBox="0 0 200 200" width="220" height="220" className="spell-svg">
                      <polygon
                        points="100,24 166,62 166,138 100,176 34,138 34,62"
                        stroke="#E6B35A"
                        strokeWidth="2.4"
                        fill="rgba(230,179,90,0.12)"
                      />
                      <polygon
                        points="100,48 145,74 145,126 100,152 55,126 55,74"
                        stroke="#5CE1E6"
                        strokeWidth="1.6"
                        strokeDasharray="5 4"
                        fill="none"
                      />
                      <path
                        d="M100 66 L108 92 L134 100 L108 108 L100 134 L92 108 L66 100 L92 92 Z"
                        fill="#E6B35A"
                      />
                    </svg>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="spell-hold-prompt">
              <span className="spell-caption">{stagePrompt}</span>
              <span className="spell-subhint">
                Please wait while Oculus opens {chapter.label} ({chapter.themeName})
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
