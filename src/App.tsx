import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS } from './data/portfolio';
import type { ChapterId, ThemeMode } from './types/portfolio';
import { SpellOverlay } from './components/SpellOverlay';
import { FlyingOculus, type SpellStage } from './components/FlyingOculus';
import { ArcaneFooter } from './components/ArcaneFooter';
import type { OwlMood } from './components/OculusOwl';
import { SanctumChapter } from './chapters/SanctumChapter';
import { GrimoireChapter } from './chapters/GrimoireChapter';
import { ChronicleChapter } from './chapters/ChronicleChapter';
import { ArcanaChapter } from './chapters/ArcanaChapter';
import { OwleryChapter } from './chapters/OwleryChapter';
import { ForgeChapter } from './chapters/ForgeChapter';

const OWL_POKE_NOTES = [
  '99.99% crash-free sessions on AXISNet. My optic lens approves.',
  'Marcelino graduated early from BINUS CS in 7 semesters with a 3.65 GPA.',
  'Click any chapter above and watch me fly over to cast its spell.',
  'You can reach Marcelino directly on WhatsApp, email, LinkedIn, or GitHub.',
];

function readInitialChapter(): ChapterId {
  const hash = window.location.hash.replace('#', '') as ChapterId;
  if (CHAPTERS.some((c) => c.id === hash)) {
    return hash;
  }
  return 'sanctum';
}

function readInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem('grimoire-theme');
    if (saved === 'midnight' || saved === 'parchment') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing.
  }
  return 'midnight';
}

function readSystemReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function App() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>(readInitialChapter);
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [motionPaused, setMotionPaused] = useState<boolean>(readSystemReducedMotion);
  const [owlVisible, setOwlVisible] = useState<boolean>(true);
  const [spellStage, setSpellStage] = useState<SpellStage>('idle');
  const [pendingSpell, setPendingSpell] = useState<ChapterId | null>(null);
  const [tourActive, setTourActive] = useState<boolean>(false);
  const [pokeIndex, setPokeIndex] = useState<number>(0);
  const [whisper, setWhisper] = useState<string | null>(null);

  const spellTimersRef = useRef<number[]>([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('grimoire-theme', theme);
    } catch {
      // Ignore storage write errors.
    }
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveChapter(readInitialChapter());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    return () => {
      spellTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const navigateWithSpell = useCallback(
    (target: ChapterId) => {
      if (target === activeChapter) return;

      spellTimersRef.current.forEach((id) => window.clearTimeout(id));
      spellTimersRef.current = [];
      setWhisper(null);

      if (motionPaused || !owlVisible) {
        setActiveChapter(target);
        setPendingSpell(null);
        setSpellStage('idle');
        window.history.replaceState(null, '', `#${target}`);
        window.scrollTo({ top: 0 });
        return;
      }

      // 4-beat spell choreography:
      // 1) Fly to center (0-420ms) -> 2) Uphold wand (420-720ms) ->
      // 3) Cast spell & emerge (720-1180ms) -> 4) Swap slide & settle.
      setPendingSpell(target);
      setSpellStage('flying-to-center');

      const raiseTimer = window.setTimeout(() => {
        setSpellStage('raising-wand');
      }, 420);

      const castTimer = window.setTimeout(() => {
        setSpellStage('casting');
      }, 720);

      const swapTimer = window.setTimeout(() => {
        setActiveChapter(target);
        window.history.replaceState(null, '', `#${target}`);
        window.scrollTo({ top: 0 });
      }, 940);

      const clearTimer = window.setTimeout(() => {
        setSpellStage('idle');
        setPendingSpell(null);
      }, 1260);

      spellTimersRef.current = [raiseTimer, castTimer, swapTimer, clearTimer];
    },
    [activeChapter, motionPaused, owlVisible]
  );

  const currentIndex = CHAPTERS.findIndex((c) => c.id === activeChapter);

  const handleStartTour = useCallback(() => {
    setOwlVisible(true);
    setTourActive(true);
    setWhisper(null);
    if (activeChapter !== 'sanctum') {
      navigateWithSpell('sanctum');
    }
  }, [activeChapter, navigateWithSpell]);

  const handleNextTour = useCallback(() => {
    const next = CHAPTERS[currentIndex + 1];
    if (next) navigateWithSpell(next.id);
  }, [currentIndex, navigateWithSpell]);

  const handlePrevTour = useCallback(() => {
    const prev = CHAPTERS[currentIndex - 1];
    if (prev) navigateWithSpell(prev.id);
  }, [currentIndex, navigateWithSpell]);

  const handleEndTour = useCallback(() => {
    setTourActive(false);
    setWhisper(null);
  }, []);

  const handlePokeOwl = useCallback(() => {
    const note = OWL_POKE_NOTES[pokeIndex % OWL_POKE_NOTES.length];
    setPokeIndex((prev) => prev + 1);
    setWhisper(note);
  }, [pokeIndex]);

  const owlMood: OwlMood =
    spellStage === 'flying-to-center'
      ? 'flying'
      : spellStage === 'raising-wand'
        ? 'raising'
        : spellStage === 'casting'
          ? 'casting'
          : tourActive
            ? 'walking'
            : 'idle';

  return (
    <div className="app-shell">
      <a href="#chapter-stage" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <button
            type="button"
            className="brand-mark"
            onClick={() => navigateWithSpell('sanctum')}
          >
            <span>Marcelino</span>
            <span className="brand-sigil">iOS Grimoire</span>
          </button>

          <nav className="desktop-nav" aria-label="Primary chapters">
            {CHAPTERS.map((chapter) => {
              const isActive = activeChapter === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  className="nav-chapter-btn"
                  aria-current={isActive ? 'page' : undefined}
                  title={`${chapter.label} (${chapter.themeName})`}
                  onClick={() => navigateWithSpell(chapter.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-chapter-pill"
                      className="nav-active-pill"
                      transition={
                        motionPaused
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <span className="nav-roman">{chapter.roman}</span>
                  <span className="nav-label">{chapter.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="utility-btn"
              onClick={() => {
                setOwlVisible((prev) => !prev);
                if (owlVisible) setTourActive(false);
              }}
              aria-pressed={owlVisible}
              title={owlVisible ? 'Hide Oculus companion' : 'Show Oculus companion'}
            >
              <span className="utility-label">{owlVisible ? 'Oculus: On' : 'Oculus: Off'}</span>
              <span aria-hidden="true">{owlVisible ? '✦' : '○'}</span>
            </button>

            <button
              type="button"
              className="utility-btn"
              onClick={() => setMotionPaused((prev) => !prev)}
              aria-pressed={motionPaused}
              title={motionPaused ? 'Resume animations' : 'Pause animations'}
            >
              <span aria-hidden="true">{motionPaused ? '▶' : '❚❚'}</span>
              <span className="utility-label">{motionPaused ? 'Resume' : 'Pause'}</span>
            </button>

            <button
              type="button"
              className="utility-btn"
              onClick={() =>
                setTheme((prev) => (prev === 'midnight' ? 'parchment' : 'midnight'))
              }
              aria-label={
                theme === 'midnight'
                  ? 'Switch to Daylight Parchment theme'
                  : 'Switch to Midnight Study theme'
              }
            >
              <span aria-hidden="true">{theme === 'midnight' ? '☀' : '☾'}</span>
              <span className="utility-label">
                {theme === 'midnight' ? 'Parchment' : 'Midnight'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <FlyingOculus
        activeChapter={activeChapter}
        spellStage={spellStage}
        pendingSpell={pendingSpell}
        tourActive={tourActive}
        motionPaused={motionPaused}
        visible={owlVisible}
        whisper={whisper}
        onNextTour={handleNextTour}
        onPrevTour={handlePrevTour}
        onEndTour={handleEndTour}
        onPokeOwl={handlePokeOwl}
        onClearWhisper={() => setWhisper(null)}
      />

      <main id="chapter-stage" className="chapter-main" tabIndex={-1}>
        <div className="editorial-rails">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter}
              initial={motionPaused ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={motionPaused ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: motionPaused ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeChapter === 'sanctum' && (
                <SanctumChapter
                  mood={owlMood}
                  motionPaused={motionPaused}
                  onStartTour={handleStartTour}
                  onNavigate={navigateWithSpell}
                  onPokeOwl={handlePokeOwl}
                />
              )}
              {activeChapter === 'grimoire' && (
                <GrimoireChapter reducedMotion={motionPaused} />
              )}
              {activeChapter === 'chronicle' && <ChronicleChapter />}
              {activeChapter === 'arcana' && (
                <ArcanaChapter onNavigate={navigateWithSpell} />
              )}
              {activeChapter === 'owlery' && <OwleryChapter />}
              {activeChapter === 'forge' && <ForgeChapter motionPaused={motionPaused} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <ArcaneFooter
        activeChapter={activeChapter}
        theme={theme}
        motionPaused={motionPaused}
        onNavigate={navigateWithSpell}
      />

      <nav className="mobile-bottom-nav" aria-label="Mobile chapters">
        {CHAPTERS.map((chapter) => (
          <button
            key={chapter.id}
            type="button"
            className="mobile-nav-btn"
            aria-current={activeChapter === chapter.id ? 'page' : undefined}
            onClick={() => navigateWithSpell(chapter.id)}
          >
            <span className="mobile-nav-roman">{chapter.roman}</span>
            <span>{chapter.shortLabel ?? chapter.label}</span>
          </button>
        ))}
      </nav>

      <SpellOverlay
        spellStage={spellStage}
        pendingSpell={pendingSpell}
        motionPaused={motionPaused}
      />
    </div>
  );
}
