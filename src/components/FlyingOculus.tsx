import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS } from '../data/portfolio';
import type { ChapterId } from '../types/portfolio';
import { OculusOwl, type OwlMood } from './OculusOwl';

export type SpellStage = 'idle' | 'flying-to-center' | 'raising-wand' | 'casting';

interface FlyingOculusProps {
  activeChapter: ChapterId;
  spellStage: SpellStage;
  pendingSpell: ChapterId | null;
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

const OWL_SIZE = 108;
const EDGE_PAD = 18;
const HEADER_SAFE_TOP = 86;
const BOTTOM_SAFE_PAD = 24;

const TEXT_SELECTOR =
  'h1, h2, h3, h4, p, li, a, button, input, textarea, dt, dd, strong, summary, .impact-tile, .channel-card';

function clampPosition(x: number, y: number): { x: number; y: number } {
  const maxX = Math.max(EDGE_PAD, window.innerWidth - OWL_SIZE - EDGE_PAD);
  const maxY = Math.max(HEADER_SAFE_TOP, window.innerHeight - OWL_SIZE - BOTTOM_SAFE_PAD);
  return {
    x: Math.max(EDGE_PAD, Math.min(maxX, x)),
    y: Math.max(HEADER_SAFE_TOP, Math.min(maxY, y)),
  };
}

// Samples five points across Oculus's footprint to detect if it is resting on top of readable text.
function isPositionOverText(x: number, y: number): boolean {
  if (typeof document === 'undefined' || !document.elementsFromPoint) return false;
  const points = [
    [x + OWL_SIZE * 0.5, y + OWL_SIZE * 0.5],
    [x + OWL_SIZE * 0.25, y + OWL_SIZE * 0.25],
    [x + OWL_SIZE * 0.75, y + OWL_SIZE * 0.25],
    [x + OWL_SIZE * 0.25, y + OWL_SIZE * 0.75],
    [x + OWL_SIZE * 0.75, y + OWL_SIZE * 0.75],
  ];

  for (const [px, py] of points) {
    const stack = document.elementsFromPoint(px, py);
    for (const el of stack) {
      if (el.closest('.roaming-oculus') || el.closest('.spell-backdrop')) continue;
      if (el.matches(TEXT_SELECTOR)) return true;
    }
  }
  return false;
}

// Picks a fresh spot inside the visible viewport; shuffles candidates and avoids repeating the previous spot.
function pickRoamSpot(
  avoidText: boolean,
  previous?: { x: number; y: number }
): { x: number; y: number } {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const maxX = Math.max(EDGE_PAD, w - OWL_SIZE - EDGE_PAD);
  const maxY = Math.max(HEADER_SAFE_TOP, h - OWL_SIZE - BOTTOM_SAFE_PAD);
  const spanY = Math.max(40, maxY - HEADER_SAFE_TOP);

  const marginSpots: { x: number; y: number }[] = [
    { x: EDGE_PAD + 8, y: HEADER_SAFE_TOP + spanY * (0.08 + Math.random() * 0.22) },
    { x: EDGE_PAD + 8, y: HEADER_SAFE_TOP + spanY * (0.45 + Math.random() * 0.25) },
    { x: EDGE_PAD + 8, y: maxY - 22 - Math.random() * 40 },
    { x: maxX - 8, y: HEADER_SAFE_TOP + spanY * (0.08 + Math.random() * 0.22) },
    { x: maxX - 8, y: HEADER_SAFE_TOP + spanY * (0.45 + Math.random() * 0.25) },
    { x: maxX - 8, y: maxY - 22 - Math.random() * 40 },
  ];

  // Shuffle margin spots so Oculus never gravitates back to the same corner
  for (let i = marginSpots.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [marginSpots[i], marginSpots[j]] = [marginSpots[j], marginSpots[i]];
  }

  const freeSpots: { x: number; y: number }[] = Array.from({ length: 10 }, () => ({
    x: EDGE_PAD + Math.random() * Math.max(10, maxX - EDGE_PAD),
    y: HEADER_SAFE_TOP + Math.random() * Math.max(10, maxY - HEADER_SAFE_TOP),
  }));

  const farEnough = (spot: { x: number; y: number }) =>
    !previous || Math.hypot(spot.x - previous.x, spot.y - previous.y) > 180;

  if (avoidText) {
    const pool = [...marginSpots, ...freeSpots];
    // Prefer a clear spot far from the previous perch
    for (const spot of pool) {
      const clamped = clampPosition(spot.x, spot.y);
      if (farEnough(clamped) && !isPositionOverText(clamped.x, clamped.y)) {
        return clamped;
      }
    }
    // Otherwise any clear spot
    for (const spot of pool) {
      const clamped = clampPosition(spot.x, spot.y);
      if (!isPositionOverText(clamped.x, clamped.y)) {
        return clamped;
      }
    }
    return clampPosition(marginSpots[0].x, marginSpots[0].y);
  }

  // Free roam: pick a random viewport spot that is meaningfully away from the current spot
  const farFree = freeSpots.find((s) => farEnough(clampPosition(s.x, s.y))) ?? freeSpots[0];
  return clampPosition(farFree.x, farFree.y);
}

export function FlyingOculus({
  activeChapter,
  spellStage,
  pendingSpell,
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
  const [target, setTarget] = useState<FlightTarget>(() => {
    if (typeof window === 'undefined') return { x: 24, y: 100, facing: 'left' };
    const safe = clampPosition(window.innerWidth - OWL_SIZE - 26, HEADER_SAFE_TOP + 12);
    return { ...safe, facing: 'left' };
  });
  const [roamMood, setRoamMood] = useState<OwlMood>('idle');
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 960 : true
  );

  const targetRef = useRef(target);
  targetRef.current = target;

  const moveTimersRef = useRef<number[]>([]);
  const textEscapeTimerRef = useRef<number | null>(null);

  const currentIndex = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const currentMeta = CHAPTERS[currentIndex] ?? CHAPTERS[0];
  const spellMeta = CHAPTERS.find((c) => c.id === pendingSpell) ?? currentMeta;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < CHAPTERS.length - 1;

  const clearMoveTimers = useCallback(() => {
    moveTimersRef.current.forEach((id) => window.clearTimeout(id));
    moveTimersRef.current = [];
  }, []);

  const clearTextEscape = useCallback(() => {
    if (textEscapeTimerRef.current !== null) {
      window.clearTimeout(textEscapeTimerRef.current);
      textEscapeTimerRef.current = null;
    }
  }, []);

  const moveTo = useCallback(
    (destX: number, destY: number, preferWalk = false) => {
      clearMoveTimers();
      clearTextEscape();

      const clamped = clampPosition(destX, destY);
      const prev = targetRef.current;
      const dist = Math.hypot(clamped.x - prev.x, clamped.y - prev.y);
      const facing: 'left' | 'right' = clamped.x < prev.x ? 'left' : 'right';

      if (motionPaused) {
        setTarget({ ...clamped, facing });
        setRoamMood('idle');
        return;
      }

      const mode: OwlMood = preferWalk && dist < 160 ? 'walking' : 'flying';
      setRoamMood(mode);
      setTarget({ ...clamped, facing });

      const settleDelay = mode === 'flying' ? 760 : 620;
      const settleTimer = window.setTimeout(() => {
        setRoamMood('idle');

        // If Oculus landed on top of text, leave within 1.5s (< 2s) to a fresh open spot.
        if (isPositionOverText(clamped.x, clamped.y)) {
          textEscapeTimerRef.current = window.setTimeout(() => {
            const clearSpot = pickRoamSpot(true, clamped);
            const escapeFacing: 'left' | 'right' = clearSpot.x < clamped.x ? 'left' : 'right';
            setRoamMood('flying');
            setTarget({ ...clearSpot, facing: escapeFacing });
            const doneTimer = window.setTimeout(() => setRoamMood('idle'), 720);
            moveTimersRef.current.push(doneTimer);
          }, 1450);
        }
      }, settleDelay);

      moveTimersRef.current.push(settleTimer);
    },
    [clearMoveTimers, clearTextEscape, motionPaused]
  );

  // Clamp strictly within viewport on every resize.
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 960);
      setTarget((prev) => {
        const clamped = clampPosition(prev.x, prev.y);
        return { ...prev, ...clamped };
      });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Choreograph the spell flight: fly to exact center -> raise wand -> cast -> glide to open spot.
  useEffect(() => {
    if (!isDesktop || !visible) return;

    if (spellStage === 'flying-to-center') {
      clearMoveTimers();
      clearTextEscape();
      const center = clampPosition(
        window.innerWidth * 0.5 - OWL_SIZE * 0.5,
        window.innerHeight * 0.44 - OWL_SIZE * 0.5
      );
      setRoamMood('flying');
      setTarget({
        ...center,
        facing: center.x < targetRef.current.x ? 'left' : 'right',
      });
      return;
    }

    if (spellStage === 'raising-wand') {
      setRoamMood('raising');
      return;
    }

    if (spellStage === 'casting') {
      setRoamMood('casting');
      return;
    }

    // Spell finished: glide from center to a varied open spot on the new chapter.
    if (spellStage === 'idle') {
      const openSpot = pickRoamSpot(true, targetRef.current);
      moveTo(openSpot.x, openSpot.y, false);
    }
  }, [spellStage, activeChapter, isDesktop, visible, clearMoveTimers, clearTextEscape, moveTo]);

  // Free roaming across the visible frame when idle (paused while a whisper/tour bubble is open or spell is casting).
  useEffect(() => {
    if (motionPaused || !visible || !isDesktop || spellStage !== 'idle' || tourActive || whisper) {
      return;
    }

    const roamInterval = window.setInterval(() => {
      const nextSpot = pickRoamSpot(false, targetRef.current);
      const dist = Math.hypot(nextSpot.x - targetRef.current.x, nextSpot.y - targetRef.current.y);
      moveTo(nextSpot.x, nextSpot.y, dist < 150);
    }, 5200);

    return () => window.clearInterval(roamInterval);
  }, [motionPaused, visible, isDesktop, spellStage, tourActive, whisper, moveTo]);

  // Also check text overlap if user scrolls text underneath a perched Oculus.
  useEffect(() => {
    if (motionPaused || !visible || !isDesktop || spellStage !== 'idle') return;

    const handleScroll = () => {
      if (textEscapeTimerRef.current !== null) return;
      const cur = targetRef.current;
      if (isPositionOverText(cur.x, cur.y)) {
        textEscapeTimerRef.current = window.setTimeout(() => {
          textEscapeTimerRef.current = null;
          if (isPositionOverText(targetRef.current.x, targetRef.current.y)) {
            const clearSpot = pickRoamSpot(true, targetRef.current);
            moveTo(clearSpot.x, clearSpot.y, false);
          }
        }, 1500);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [motionPaused, visible, isDesktop, spellStage, moveTo]);

  useEffect(() => {
    return () => {
      clearMoveTimers();
      clearTextEscape();
    };
  }, [clearMoveTimers, clearTextEscape]);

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
  const effectiveMood: OwlMood =
    spellStage === 'flying-to-center'
      ? 'flying'
      : spellStage === 'raising-wand'
        ? 'raising'
        : spellStage === 'casting'
          ? 'casting'
          : roamMood;

  if (!isDesktop) {
    if (!tourActive && !whisper && spellStage === 'idle') return null;

    return (
      <div className="mobile-owl-ribbon" role="region" aria-live="polite">
        <OculusOwl
          mood={effectiveMood}
          size={62}
          motionPaused={motionPaused}
          onPoke={onPokeOwl}
        />
        <div className="mobile-owl-copy">
          <p>{speechText ?? `Casting ${spellMeta.spellName}...`}</p>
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

  // Flip whisper bubble automatically so it never clips outside the visible frame.
  const placeWhisperRight =
    typeof window !== 'undefined' && target.x + OWL_SIZE * 0.5 > window.innerWidth * 0.5;
  const placeWhisperAbove =
    typeof window !== 'undefined' && target.y + OWL_SIZE + 170 > window.innerHeight;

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
          : spellStage === 'flying-to-center'
            ? { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
            : effectiveMood === 'flying'
              ? { type: 'spring', stiffness: 72, damping: 14, mass: 0.9 }
              : { duration: 0.6, ease: 'easeInOut' }
      }
      aria-label="Oculus roaming companion"
    >
      <OculusOwl
        mood={effectiveMood}
        size={OWL_SIZE}
        motionPaused={motionPaused}
        facing={target.facing}
        onPoke={onPokeOwl}
      />

      <AnimatePresence>
        {speechText && spellStage === 'idle' && (
          <motion.div
            className={`owl-whisper ${placeWhisperRight ? 'whisper-align-right' : 'whisper-align-left'} ${placeWhisperAbove ? 'whisper-above' : 'whisper-below'}`}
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
