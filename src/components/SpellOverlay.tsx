import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ChapterId } from '../types/portfolio';
import { CHAPTERS } from '../data/portfolio';

interface SpellOverlayProps {
  activeSpell: ChapterId | null;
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

export function SpellOverlay({ activeSpell, motionPaused }: SpellOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!activeSpell || motionPaused) return;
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
    const cy = height * 0.45;
    const palette = ['#E6B35A', '#FFE29E', '#5CE1E6'];

    const particles: Particle[] = Array.from({ length: 42 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 42 + (Math.random() - 0.5) * 0.25;
      const speed = 2.4 + Math.random() * 5.2;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.8 + Math.random() * 2.8,
        alpha: 0.95,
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
        p.alpha -= 0.024;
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
  }, [activeSpell, motionPaused]);

  if (motionPaused) return null;

  const chapter = CHAPTERS.find((c) => c.id === activeSpell);

  return (
    <AnimatePresence>
      {activeSpell && chapter && (
        <motion.div
          className="spell-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
        >
          <canvas ref={canvasRef} className="spell-canvas" />

          <motion.div
            className="spell-sigil-stage"
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: 1.08, opacity: 1 }}
            exit={{ scale: 1.25, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeSpell === 'grimoire' && (
              <svg viewBox="0 0 220 220" width="220" height="220" className="spell-svg">
                <motion.circle
                  cx="110"
                  cy="110"
                  r="90"
                  stroke="#E6B35A"
                  strokeWidth="2"
                  strokeDasharray="10 6"
                  fill="none"
                  animate={{ rotate: 120 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                />
                <motion.polygon
                  points="110,30 180,150 40,150"
                  stroke="#5CE1E6"
                  strokeWidth="1.6"
                  fill="none"
                  animate={{ rotate: -90 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                />
                <circle cx="110" cy="110" r="46" stroke="#E6B35A" strokeWidth="1.5" fill="none" />
              </svg>
            )}

            {activeSpell === 'sanctum' && (
              <svg viewBox="0 0 220 220" width="220" height="220" className="spell-svg">
                <circle cx="110" cy="110" r="72" stroke="#E6B35A" strokeWidth="2" fill="none" />
                <path
                  d="M110 22 L124 96 L198 110 L124 124 L110 198 L96 124 L22 110 L96 96 Z"
                  stroke="#FFE29E"
                  strokeWidth="1.8"
                  fill="rgba(230,179,90,0.12)"
                />
              </svg>
            )}

            {activeSpell === 'chronicle' && (
              <svg viewBox="0 0 260 140" width="260" height="140" className="spell-svg">
                <motion.rect
                  x="20"
                  y="24"
                  width="220"
                  height="92"
                  rx="8"
                  stroke="#E6B35A"
                  strokeWidth="2"
                  fill="rgba(23,30,51,0.75)"
                  initial={{ scaleX: 0.1 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                />
                <line x1="46" y1="54" x2="214" y2="54" stroke="#5CE1E6" strokeWidth="1.6" />
                <line x1="46" y1="74" x2="188" y2="74" stroke="#E6B35A" strokeWidth="1.4" />
                <line x1="46" y1="94" x2="160" y2="94" stroke="#E6B35A" strokeWidth="1.2" opacity="0.7" />
              </svg>
            )}

            {activeSpell === 'arcana' && (
              <svg viewBox="0 0 240 180" width="240" height="180" className="spell-svg">
                <path
                  d="M40 130 L92 58 L156 112 L202 44 M92 58 L156 54 L156 112"
                  stroke="#5CE1E6"
                  strokeWidth="1.8"
                  fill="none"
                />
                {[
                  [40, 130],
                  [92, 58],
                  [156, 54],
                  [156, 112],
                  [202, 44],
                ].map(([cx, cy], idx) => (
                  <circle key={idx} cx={cx} cy={cy} r="6" fill="#E6B35A" stroke="#0F1424" strokeWidth="2" />
                ))}
              </svg>
            )}

            {activeSpell === 'owlery' && (
              <svg viewBox="0 0 200 200" width="200" height="200" className="spell-svg">
                <circle cx="100" cy="100" r="64" stroke="#E6B35A" strokeWidth="2.5" fill="rgba(230,179,90,0.12)" />
                <circle cx="100" cy="100" r="46" stroke="#5CE1E6" strokeWidth="1.4" strokeDasharray="5 4" fill="none" />
                <path d="M74 86 L100 108 L126 86 M74 86 H126 V118 H74 Z" stroke="#F4EDE1" strokeWidth="2" fill="none" />
              </svg>
            )}

            <span className="spell-caption">{chapter.spellName}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
