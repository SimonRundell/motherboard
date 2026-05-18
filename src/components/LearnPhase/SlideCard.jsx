import { useState } from 'react';

/**
 * @component SlideCard
 * @description Renders a single teaching slide with optional accordion subsidiaryPoints.
 * @param {Object} props
 * @param {Object} props.slide - Slide data from learnSlides
 */
export default function SlideCard({ slide }) {
  const [expandedSub, setExpandedSub] = useState(null);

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
