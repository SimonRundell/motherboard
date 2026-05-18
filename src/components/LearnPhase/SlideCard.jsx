/**
 * @fileoverview SlideCard component — renders one teaching slide in the Learn
 * phase carousel. Supports an optional accordion of subsidiary points for
 * slides with multiple sub-topics.
 * @module SlideCard
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

import { useState } from 'react';

/**
 * @component SlideCard
 * @description Renders a single teaching slide card containing:
 * - A header with an emoji icon, the slide title, and a category badge.
 * - A summary paragraph with an accent left-border.
 * - An optional unordered bullet list of facts.
 * - An optional accordion of subsidiary points (one open at a time).
 * - A hook / memorable analogy displayed with an amber left-border.
 *
 * The accordion uses CSS max-height animation (controlled by the
 * `slide-card__sub-item--open` modifier class) rather than JavaScript
 * height calculations, keeping the implementation simple and performant.
 *
 * @param {Object}     props
 * @param {import('../../data/learnSlides').LearnSlide} props.slide
 *   The slide data object to render.
 * @returns {JSX.Element}
 *
 * @example
 * import { learnSlides } from '../../data/learnSlides';
 * <SlideCard slide={learnSlides[0]} />
 */
export default function SlideCard({ slide }) {
  // null means all accordion rows collapsed; a number is the open row's index.
  const [expandedSub, setExpandedSub] = useState(null);

  /**
   * Toggle an accordion subsidiary row open or closed.
   * Clicking the currently open row closes it (accordion collapses to none).
   * @param {number} index - Array index of the subsidiary point to toggle.
   */
  const toggleSub = (index) => {
    setExpandedSub(prev => prev === index ? null : index);
  };

  return (
    <div className="slide-card">
      <div className="slide-card__header">
        <span className="slide-card__icon" role="img" aria-hidden="true">{slide.icon}</span>
        <h2 className="slide-card__title">{slide.title}</h2>
        <span className="slide-card__category">{slide.category}</span>
      </div>

      <p className="slide-card__summary">{slide.summary}</p>

      {slide.facts && slide.facts.length > 0 && (
        <ul className="slide-card__facts">
          {slide.facts.map((fact, i) => (
            <li key={i}>{fact}</li>
          ))}
        </ul>
      )}

      {slide.subsidiaryPoints && slide.subsidiaryPoints.length > 0 && (
        <div className="slide-card__subsidiary" role="list">
          {slide.subsidiaryPoints.map((point, i) => (
            <div
              key={i}
              className={`slide-card__sub-item${expandedSub === i ? ' slide-card__sub-item--open' : ''}`}
              role="listitem"
            >
              <button
                className="slide-card__sub-header"
                onClick={() => toggleSub(i)}
                aria-expanded={expandedSub === i}
                aria-controls={`sub-detail-${slide.id}-${i}`}
              >
                <span className="slide-card__sub-icon" role="img" aria-hidden="true">{point.icon}</span>
                <span className="slide-card__sub-label">{point.label}</span>
                <span className="slide-card__sub-chevron" aria-hidden="true">▼</span>
              </button>
              <div
                id={`sub-detail-${slide.id}-${i}`}
                className="slide-card__sub-detail"
                role="region"
                aria-label={point.label}
              >
                {point.detail}
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="slide-card__hook">💡 {slide.hook}</p>
    </div>
  );
}
