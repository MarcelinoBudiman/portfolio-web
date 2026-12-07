import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS } from '../data/portfolio';
import type { ChapterId } from '../types/portfolio';
import { OculusOwl, type OwlMood } from './OculusOwl';

interface FlyingOculusProps {
  activeChapter: ChapterId;
  activeSpell: ChapterId | null;
  tourActive: boolean;
  motionPaused: boolean;
  visible: boolean;
  whisper: string | null;
  onNextTour: () => void;
  onPrevTour: () => void;
  onEndTour: () => void;
  onPokeOwl: () => void;
  onClearWhisper: () => void;
}

interface FlightTarget {
  x: number;
  y: number;
  facing: 'left' | 'right';
}

// Perch coordinates expressed as viewport ratios so Oculus flies across the stage naturally.
const CHAPTER_PERCHES: Record<ChapterId, { rx: number; ry: number; facing: 'left' | 'right' }> = {
  sanctum: { rx: 0.78, ry: 0.24, facing: 'left' },
  grimoire: { rx: 0.84, ry: 0.19, facing: 'left' },
  chronicle: { rx: 0.82, ry: 0.26, facing: 'left' },
  arcana: { rx: 0.84, ry: 0.21, facing: 'left' },
  owlery: { rx: 0.76, ry: 0.24, facing: 'left' },
};

export function FlyingOculus({
  activeChapter,
  activeSpell,
  tourActive,
  motionPaused,
  visible,
  whisper,
  onNextTour,
  onPrevTour,
  onEndTour,
  onPokeOwl,
  onClearWhisper,
}: FlyingOculusProps) {
  const [target, setTarget] = useState<FlightTarget>({ x: 0, y: 120, facing: 'left' });
  const [flightState, setFlightState] = useState<OwlMood>('idle');
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 960 : true
  );
  const timersRef = useRef<number[]>([]);

  const currentIndex = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const currentMeta = CHAPTERS[currentIndex] ?? CHAPTERS[0];
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < CHAPTERS.length - 1;

  // Keep viewport measurements responsive on resize.
  useEffect(() => {
    const updatePosition = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setIsDesktop(w >= 960);
      const perch = CHAPTER_PERCHES[activeChapter];
      const clampedX = Math.max(24, Math.min(w - 140, w * perch.rx));
      const clampedY = Math.max(84, Math.min(h - 190, h * perch.ry));
      setTarget({ x: clampedX, y: clampedY, facing: perch.facing });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [activeChapter]);

  // Choreograph Oculus flying -> casting -> landing with a little walking hop on chapter change.
  useEffect(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    if (motionPaused) {
      setFlightState('idle');
      return;
    }

    if (activeSpell) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setFlightState('flying');
      setTarget({
        x: Math.max(24, w * 0.5 - 56),
        y: Math.max(96, h * 0.34),
        facing: 'right',
      });

      const castTimer = window.setTimeout(() => {
        setFlightState('casting');
      }, 180);

      timersRef.current = [castTimer];
      return;
    }

    // Swoop from center to the chapter perch, then do a short walking waddle as it lands.
    const w = window.innerWidth;
    const h = window.innerHeight;
    const perch = CHAPTER_PERCHES[activeChapter];
    const landX = Math.max(24, Math.min(w - 140, w * perch.rx));
    const landY = Math.max(84, Math.min(h - 190, h * perch.ry));

    setFlightState('flying');
    setTarget({ x: landX, y: landY, facing: perch.facing });

    const walkTimer = window.setTimeout(() => {
      setFlightState('walking');
      setTarget({ x: Math.max(24, landX - 24), y: landY + 8, facing: perch.facing });
    }, 680);

    const idleTimer = window.setTimeout(() => {
      setFlightState('idle');
    }, 1550);

    timersRef.current = [walkTimer, idleTimer];

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, [activeChapter, activeSpell, motionPaused]);

  // Gentle periodic little stroll on its perch when in idle tour mode so Oculus feels alive.
  useEffect(() => {
    if (motionPaused || !visible || !isDesktop || activeSpell) return;

    const strollInterval = window.setInterval(() => {
      setFlightState('walking');
      setTarget((prev) => {
        const goLeft = prev.facing === 'right';
        const delta = goLeft ? -28 : 28;
        const nextX = Math.max(80, Math.min(window.innerWidth - 150, prev.x + delta));
        return { ...prev, x: nextX, facing: goLeft ? 'left' : 'right' };
      });
      window.setTimeout(() => setFlightState('idle'), 950);
    }, 8500);

    return () => window.clearInterval(strollInterval);
  }, [motionPaused, visible, isDesktop, activeSpell]);

  useEffect(() => {
    if (!tourActive && !whisper) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (tourActive) onEndTour();
        else onClearWhisper();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tourActive, whisper, onEndTour, onClearWhisper]);

  if (!visible) return null;

  const speechText = whisper ?? (tourActive ? currentMeta.tourNote : null);
  const effectiveMood: OwlMood = activeSpell ? 'casting' : flightState;

  // On mobile, show Oculus as a compact inline banner only when tour/whisper is active,
  // or swooping during a spell, so it never sits over bottom content.
  if (!isDesktop) {
    if (!tourActive && !whisper && !activeSpell) return null;

    return (
      <div className="mobile-owl-ribbon" role="region" aria-live="polite">
        <OculusOwl
          mood={effectiveMood}
          size={62}
          motionPaused={motionPaused}
          onPoke={onPokeOwl}
        />
        <div className="mobile-owl-copy">
          <p>{speechText ?? `Casting ${currentMeta.spellName}...`}</p>
          {tourActive && (
            <div className="whisper-actions">
              <button type="button" className="whisper-btn" disabled={!hasPrev} onClick={onPrevTour}>
                Back
              </button>
              {hasNext ? (
                <button type="button" className="whisper-btn whisper-primary" onClick={onNextTour}>
                  Fly next
                </button>
              ) : (
                <button type="button" className="whisper-btn whisper-primary" onClick={onEndTour}>
                  Done
                </button>
              )}
              <button type="button" className="whisper-btn" onClick={onEndTour}>
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="roaming-oculus"
      animate={{
        x: target.x,
        y: target.y,
        rotate: effectiveMood === 'flying' ? (target.facing === 'left' ? -8 : 8) : 0,
      }}
      transition={
        motionPaused
          ? { duration: 0 }
          : effectiveMood === 'flying'
            ? { type: 'spring', stiffness: 75, damping: 14, mass: 0.9 }
            : { duration: 0.75, ease: 'easeInOut' }
      }
      aria-label="Oculus roaming companion"
    >
      <OculusOwl
        mood={effectiveMood}
        size={110}
        motionPaused={motionPaused}
        facing={target.facing}
        onPoke={onPokeOwl}
      />

      <AnimatePresence>
        {speechText && !activeSpell && (
          <motion.div
            className="owl-whisper"
            initial={motionPaused ? false : { opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={motionPaused ? undefined : { opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
          >
            <p className="whisper-text">{speechText}</p>
            <div className="whisper-actions">
              {tourActive ? (
                <>
                  <span className="whisper-step">
                    {currentIndex + 1}/{CHAPTERS.length}
                  </span>
                  <button
                    type="button"
                    className="whisper-btn"
                    disabled={!hasPrev}
                    onClick={onPrevTour}
                  >
                    Back
                  </button>
                  {hasNext ? (
                    <button
                      type="button"
                      className="whisper-btn whisper-primary"
                      onClick={onNextTour}
                    >
                      Fly next
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="whisper-btn whisper-primary"
                      onClick={onEndTour}
                    >
                      Finish
                    </button>
                  )}
                  <button type="button" className="whisper-btn" onClick={onEndTour}>
                    End
                  </button>
                </>
              ) : (
                <button type="button" className="whisper-btn" onClick={onClearWhisper}>
                  Got it
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
