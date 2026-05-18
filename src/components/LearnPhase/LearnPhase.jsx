/**
 * @fileoverview LearnPhase component — the first phase of the activity.
 * Renders a navigable carousel of teaching slides drawn from learnSlides.js
 * and exposes a progress bar plus keyboard navigation (arrow keys).
 * @module LearnPhase
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

import { useState, useEffect } from 'react';
import { learnSlides } from '../../data/learnSlides';
import SlideCard from './SlideCard';

/**
 * @component LearnPhase
 * @description Renders the Learn phase: a full-screen slide carousel with a
 * progress bar, Previous / Next navigation buttons, and keyboard support.
 * On the final slide the Next button is replaced by a "Start Labelling
 * Activity" call-to-action that triggers the phase transition.
 *
 * Keyboard navigation: ArrowRight / ArrowDown advance; ArrowLeft / ArrowUp
 * go back. The listener is re-attached whenever currentIndex changes so that
 * the closure captures the updated boundary values.
 *
 * @param {Object}   props
 * @param {function(): void} props.onComplete - Callback invoked when the student
 *   clicks "Start Labelling Activity" on the last slide. Should advance the
 *   app to the 'label' phase.
 * @returns {JSX.Element}
 *
 * @example
 * <LearnPhase onComplete={() => setPhase('label')} />
 */
export default function LearnPhase({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = learnSlides.length;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  const progressPercent = ((currentIndex + 1) / total) * 100;

  /** Advance to the next slide; no-op if already on the last slide. */
  const goNext = () => { if (!isLast) setCurrentIndex(i => i + 1); };

  /** Return to the previous slide; no-op if already on the first slide. */
  const goPrev = () => { if (!isFirst) setCurrentIndex(i => i - 1); };

  // Re-register the keyboard listener each time currentIndex changes so that
  // the goNext/goPrev closures reference the latest boundary booleans.
  useEffect(() => {
    /**
     * Handle keyboard arrow key presses for slide navigation.
     * @param {KeyboardEvent} e
     */
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goNext();
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   goPrev();
    };
    window.addEventListener('keydown', handleKey);
    // Clean up the previous listener before the next effect run or unmount.
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex]);

  return (
    <div className="learn-phase">
      <div className="learn-phase__progress" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={total}>
        <div className="learn-phase__progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="learn-phase__content">
        <SlideCard key={currentIndex} slide={learnSlides[currentIndex]} />
      </div>

      <nav className="learn-phase__nav" aria-label="Slide navigation">
        <button
          className="learn-phase__nav-btn"
          onClick={goPrev}
          disabled={isFirst}
          aria-label="Previous slide"
        >
          ← Previous
        </button>

        <span className="learn-phase__counter" aria-live="polite">
          Slide {currentIndex + 1} of {total}
        </span>

        {isLast ? (
          <button
            className="learn-phase__nav-btn learn-phase__nav-btn--complete"
            onClick={onComplete}
            aria-label="Start labelling activity"
          >
            Start Labelling Activity →
          </button>
        ) : (
          <button
            className="learn-phase__nav-btn"
            onClick={goNext}
            aria-label="Next slide"
          >
            Next →
          </button>
        )}
      </nav>
    </div>
  );
}
