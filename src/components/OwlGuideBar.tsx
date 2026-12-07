import { useEffect } from 'react';
import { CHAPTERS } from '../data/portfolio';
import type { ChapterId } from '../types/portfolio';
import { OculusOwl, type OwlMood } from './OculusOwl';

interface OwlGuideBarProps {
  activeChapter: ChapterId;
  tourActive: boolean;
  isExpanded: boolean;
  mood: OwlMood;
  motionPaused: boolean;
  customNote: string | null;
  onToggleExpand: () => void;
  onStartTour: () => void;
  onEndTour: () => void;
  onNavigate: (chapter: ChapterId) => void;
  onPokeOwl: () => void;
}

export function OwlGuideBar({
  activeChapter,
  tourActive,
  isExpanded,
  mood,
  motionPaused,
  customNote,
  onToggleExpand,
  onStartTour,
  onEndTour,
  onNavigate,
  onPokeOwl,
}: OwlGuideBarProps) {
  const currentIndex = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const currentMeta = CHAPTERS[currentIndex] ?? CHAPTERS[0];
  const prevChapter = currentIndex > 0 ? CHAPTERS[currentIndex - 1] : null;
  const nextChapter = currentIndex < CHAPTERS.length - 1 ? CHAPTERS[currentIndex + 1] : null;

  useEffect(() => {
    if (!isExpanded && !tourActive) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (tourActive) {
          onEndTour();
        } else if (isExpanded) {
          onToggleExpand();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isExpanded, tourActive, onEndTour, onToggleExpand]);

  const message = customNote ?? (tourActive ? currentMeta.tourNote : currentMeta.owlGreeting);

  return (
    <aside className="owl-dock" aria-label="Oculus portfolio guide">
      {isExpanded || tourActive ? (
        <div className="owl-card" role="region" aria-live="polite">
          <div className="owl-card-avatar">
            <OculusOwl mood={mood} size={78} motionPaused={motionPaused} onPoke={onPokeOwl} />
          </div>

          <div className="owl-card-body">
            <div className="owl-card-top">
              <span className="owl-name">
                Oculus
                {tourActive && (
                  <span className="owl-step-tag">
                    Stop {currentIndex + 1} of {CHAPTERS.length}
                  </span>
                )}
              </span>
              <button
                type="button"
                className="owl-dismiss-btn"
                onClick={tourActive ? onEndTour : onToggleExpand}
                aria-label={tourActive ? 'Close guided tour' : 'Minimize Oculus note'}
              >
                {tourActive ? 'End tour' : 'Hide'}
              </button>
            </div>

            <p className="owl-speech">{message}</p>

            <div className="owl-card-actions">
              {tourActive ? (
                <>
                  <button
                    type="button"
                    className="owl-action-btn"
                    disabled={!prevChapter}
                    onClick={() => prevChapter && onNavigate(prevChapter.id)}
                  >
                    Previous
                  </button>
                  {nextChapter ? (
                    <button
                      type="button"
                      className="owl-action-btn owl-action-primary"
                      onClick={() => onNavigate(nextChapter.id)}
                    >
                      Cast to {nextChapter.label}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="owl-action-btn owl-action-primary"
                      onClick={onEndTour}
                    >
                      Finish tour
                    </button>
                  )}
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="owl-action-btn owl-action-primary"
                    onClick={onStartTour}
                  >
                    Start guided tour
                  </button>
                  {nextChapter && (
                    <button
                      type="button"
                      className="owl-action-btn"
                      onClick={() => onNavigate(nextChapter.id)}
                    >
                      Next: {nextChapter.label}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="owl-perch-trigger"
          onClick={onToggleExpand}
          aria-label="Open Oculus owl guide"
        >
          <OculusOwl mood={mood} size={52} motionPaused={motionPaused} interactive={false} />
          <span>Ask Oculus</span>
        </button>
      )}
    </aside>
  );
}
