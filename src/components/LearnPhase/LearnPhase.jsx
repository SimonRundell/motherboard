import { useState, useEffect } from 'react';
import { learnSlides } from '../../data/learnSlides';
import SlideCard from './SlideCard';

/**
 * @component LearnPhase
 * @description Carousel through all learnSlides with keyboard navigation.
 * @param {Object} props
 * @param {function} props.onComplete - Called when student clicks "Start Labelling"
 */
export default function LearnPhase({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = learnSlides.length;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  const progressPercent = ((currentIndex + 1) / total) * 100;

  const goNext = () => { if (!isLast) setCurrentIndex(i => i + 1); };
  const goPrev = () => { if (!isFirst) setCurrentIndex(i => i - 1); };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goNext();
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   goPrev();
    };
    window.addEventListener('keydown', handleKey);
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
