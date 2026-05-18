import { useState } from 'react';

/**
 * @component ResultsPhase
 * @description Shows scored results with per-scene breakdown.
 * @param {Object} props
 * @param {Array} props.scenes
 * @param {Object} props.placements
 * @param {function} props.onReset - Reset all and return to learn
 * @param {function} props.onBackToLearn - Go back to learn, clear placements
 */
export default function ResultsPhase({ scenes, placements, onReset, onBackToLearn }) {
  const [openScenes, setOpenScenes] = useState(() => scenes.map(() => true));

  const toggleScene = (i) => {
    setOpenScenes(prev => prev.map((v, idx) => idx === i ? !v : v));
  };

  const results = scenes.map(scene => {
    const sp = placements[scene.id] || {};
    const hotspotResults = scene.hotspots.map(hs => ({
      hotspot: hs,
      placedLabelId: sp[hs.id] || null,
      isCorrect: sp[hs.id] === hs.correctLabelId,
      correctLabel: scene.labels.find(l => l.id === hs.correctLabelId),
      placedLabel: sp[hs.id] ? scene.labels.find(l => l.id === sp[hs.id]) : null,
    }));
    const correct = hotspotResults.filter(r => r.isCorrect).length;
    return { scene, hotspotResults, correct, total: scene.hotspots.length };
  });

  const totalCorrect = results.reduce((sum, r) => sum + r.correct, 0);
  const totalHotspots = results.reduce((sum, r) => sum + r.total, 0);
  const percentage = Math.round((totalCorrect / totalHotspots) * 100);

  const getBandMessage = (pct) => {
    if (pct >= 90) return 'Excellent! You clearly know your hardware.';
    if (pct >= 70) return 'Good work — review the highlighted items.';
    if (pct >= 50) return 'Getting there — go back to the Learn phase and try again.';
    return 'Revisit the Learn phase before trying again.';
  };

  const getBarColor = (pct) => {
    if (pct >= 70) return 'var(--accent-green)';
    if (pct >= 50) return 'var(--accent-amber)';
    return 'var(--accent-red)';
  };

  return (
    <div className="results-phase">
      {/* Score hero */}
      <div className="results-phase__score-hero">
        <div className="results-phase__score-number">{totalCorrect} / {totalHotspots}</div>
        <div className="results-phase__score-label">({percentage}%) — {getBandMessage(percentage)}</div>
        <div className="results-phase__progress-bar" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="results-phase__progress-bar-fill"
            style={{ width: `${percentage}%`, background: getBarColor(percentage) }}
          />
        </div>
      </div>

      {/* Per-scene results */}
      {results.map((result, i) => (
        <div key={result.scene.id} className="results-phase__scene-result">
          <div
            className="results-phase__scene-header"
            onClick={() => toggleScene(i)}
            role="button"
            aria-expanded={openScenes[i]}
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && toggleScene(i)}
          >
            <span className="results-phase__scene-title">{result.scene.title}</span>
            <span className="results-phase__scene-score">
              {result.correct} / {result.total} correct {openScenes[i] ? '▲' : '▼'}
            </span>
          </div>

          {openScenes[i] && (
            <div className="results-phase__rows">
              {result.hotspotResults.map(r => {
                if (r.isCorrect) {
                  return (
                    <div key={r.hotspot.id} className="results-phase__row results-phase__row--correct">
                      <span className="results-phase__row-icon">✓</span>
                      <div className="results-phase__row-content">
                        <span className="results-phase__row-placed">{r.correctLabel?.text}</span>
                        <span className="results-phase__row-hint">{r.hotspot.hint}</span>
                      </div>
                    </div>
                  );
                }
                if (r.placedLabel) {
                  return (
                    <div key={r.hotspot.id} className="results-phase__row results-phase__row--wrong">
                      <span className="results-phase__row-icon">✗</span>
                      <div className="results-phase__row-content">
                        <span className="results-phase__row-placed">You placed: {r.placedLabel.text}</span>
                        <span className="results-phase__row-correct">Correct answer: {r.correctLabel?.text}</span>
                        <span className="results-phase__row-hint">{r.hotspot.hint}</span>
                      </div>
                    </div>
                  );
                }
                return (
                  <div key={r.hotspot.id} className="results-phase__row results-phase__row--unanswered">
                    <span className="results-phase__row-icon">○</span>
                    <div className="results-phase__row-content">
                      <span className="results-phase__row-placed">Not answered</span>
                      <span className="results-phase__row-correct">Correct answer: {r.correctLabel?.text}</span>
                      <span className="results-phase__row-hint">{r.hotspot.hint}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}

      <div className="results-phase__actions">
        <button className="results-phase__btn results-phase__btn--secondary" onClick={onBackToLearn}>
          ← Back to Learn
        </button>
        <button className="results-phase__btn results-phase__btn--primary" onClick={onReset}>
          Try Again
        </button>
      </div>
    </div>
  );
}
