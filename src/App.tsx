import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS, PROFILE } from './data/portfolio';
import type { ChapterId, ThemeMode } from './types/portfolio';
import { SpellOverlay } from './components/SpellOverlay';
import { OwlGuideBar } from './components/OwlGuideBar';
import type { OwlMood } from './components/OculusOwl';
import { SanctumChapter } from './chapters/SanctumChapter';
import { GrimoireChapter } from './chapters/GrimoireChapter';
import { ChronicleChapter } from './chapters/ChronicleChapter';
import { ArcanaChapter } from './chapters/ArcanaChapter';
import { OwleryChapter } from './chapters/OwleryChapter';

const OWL_POKE_NOTES = [
  'Optic reading: 99.99% crash-free sessions on AXISNet. Very few force unwraps survive my scan.',
  'Fun footnote: Marcelino finished his BINUS Computer Science degree early in 7 semesters with a 3.65 GPA.',
  'My brass half approves of the Adapter Pattern Marcelino used to unify MoEngage and Firebase into DXP.',
  'Left eye watches the SwiftUI craft; right optic checks the unit tests.',
  'You can switch between Midnight Study and Daylight Parchment in the top bar anytime.',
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
  const [activeSpell, setActiveSpell] = useState<ChapterId | null>(null);
  const [tourActive, setTourActive] = useState<boolean>(false);
  const [owlExpanded, setOwlExpanded] = useState<boolean>(false);
  const [pokeIndex, setPokeIndex] = useState<number>(0);
  const [customOwlNote, setCustomOwlNote] = useState<string | null>(null);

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
      const next = readInitialChapter();
      setActiveChapter(next);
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
      setCustomOwlNote(null);

      if (motionPaused) {
        setActiveChapter(target);
        window.history.replaceState(null, '', `#${target}`);
        window.scrollTo({ top: 0 });
        return;
      }

      setActiveSpell(target);
      const swapTimer = window.setTimeout(() => {
        setActiveChapter(target);
        window.history.replaceState(null, '', `#${target}`);
        window.scrollTo({ top: 0 });
      }, 240);

      const clearTimer = window.setTimeout(() => {
        setActiveSpell(null);
      }, 660);

      spellTimersRef.current = [swapTimer, clearTimer];
    },
    [activeChapter, motionPaused]
  );

  const handleStartTour = useCallback(() => {
    setTourActive(true);
    setOwlExpanded(true);
    setCustomOwlNote(null);
    if (activeChapter !== 'sanctum') {
      navigateWithSpell('sanctum');
    }
  }, [activeChapter, navigateWithSpell]);

  const handleEndTour = useCallback(() => {
    setTourActive(false);
    setOwlExpanded(false);
    setCustomOwlNote(null);
  }, []);

  const handlePokeOwl = useCallback(() => {
    const note = OWL_POKE_NOTES[pokeIndex % OWL_POKE_NOTES.length];
    setPokeIndex((prev) => prev + 1);
    setCustomOwlNote(note);
    setOwlExpanded(true);
  }, [pokeIndex]);

  const owlMood: OwlMood = activeSpell ? 'casting' : tourActive ? 'guiding' : 'idle';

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
            <span className="brand-sigil">iOS // Grimoire</span>
          </button>

          <nav className="desktop-nav" aria-label="Primary chapters">
            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                className="nav-chapter-btn"
                aria-current={activeChapter === chapter.id ? 'page' : undefined}
                onClick={() => navigateWithSpell(chapter.id)}
              >
                <span className="nav-roman">{chapter.roman}</span>
                <span>{chapter.label}</span>
              </button>
            ))}
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="utility-btn"
              onClick={() => setMotionPaused((prev) => !prev)}
              aria-pressed={motionPaused}
              title={motionPaused ? 'Resume spell animations' : 'Pause spell animations'}
            >
              <span aria-hidden="true">{motionPaused ? '▶' : '❚❚'}</span>
              <span className="utility-label">
                {motionPaused ? 'Resume motion' : 'Pause motion'}
              </span>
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

      <main id="chapter-stage" className="chapter-main" tabIndex={-1}>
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
            {activeChapter === 'grimoire' && <GrimoireChapter />}
            {activeChapter === 'chronicle' && <ChronicleChapter />}
            {activeChapter === 'arcana' && <ArcanaChapter />}
            {activeChapter === 'owlery' && <OwleryChapter />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p>
            {PROFILE.name} / {PROFILE.role} / {PROFILE.location}
          </p>
          <div className="footer-links">
            <a href={`mailto:${PROFILE.email}`}>Email</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a
              href="https://apps.apple.com/id/app/axisnet/id497146073"
              target="_blank"
              rel="noopener noreferrer"
            >
              AXISNet App Store
            </a>
          </div>
        </div>
      </footer>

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
            <span>{chapter.label}</span>
          </button>
        ))}
      </nav>

      <OwlGuideBar
        activeChapter={activeChapter}
        tourActive={tourActive}
        isExpanded={owlExpanded}
        mood={owlMood}
        motionPaused={motionPaused}
        customNote={customOwlNote}
        onToggleExpand={() => {
          setCustomOwlNote(null);
          setOwlExpanded((prev) => !prev);
        }}
        onStartTour={handleStartTour}
        onEndTour={handleEndTour}
        onNavigate={navigateWithSpell}
        onPokeOwl={handlePokeOwl}
      />

      <SpellOverlay activeSpell={activeSpell} motionPaused={motionPaused} />
    </div>
  );
}
