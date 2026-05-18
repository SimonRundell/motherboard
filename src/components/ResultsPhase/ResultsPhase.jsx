/**
 * @fileoverview ResultsPhase component — the third and final phase of the
 * activity. Computes per-hotspot correctness, aggregates a total score and
 * percentage, selects a performance band message, and renders a collapsible
 * per-scene breakdown with colour-coded rows for correct, wrong, and
 * unanswered hotspots.
 * @module ResultsPhase
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

import { useState } from 'react';

/**
 * @typedef {Object} HotspotResult
 * The computed result for a single hotspot after scoring.
 * @property {import('../../data/scenes').Hotspot}      hotspot       - The hotspot definition.
 * @property {string|null}                              placedLabelId - The label id the student placed,
 *                                                                      or null if unanswered.
 * @property {boolean}                                  isCorrect     - True when placedLabelId === hotspot.correctLabelId.
 * @property {import('../../data/scenes').Label}        correctLabel  - The label object for the correct answer.
 * @property {import('../../data/scenes').Label|null}   placedLabel   - The label object the student placed, or null.
 */

/**
 * @typedef {Object} SceneResult
 * Aggregated results for one scene.
 * @property {import('../../data/scenes').Scene} scene          - The scene definition.
 * @property {HotspotResult[]}                   hotspotResults - Per-hotspot results.
 * @property {number}                            correct        - Number of correctly answered hotspots.
 * @property {number}                            total          - Total number of hotspots in the scene.
 */

/**
 * @component ResultsPhase
 * @description Renders the Results phase: a score hero section showing the
 * total correct / total hotspots with a percentage and a coloured progress bar,
 * followed by one collapsible card per scene containing colour-coded rows for
 * each hotspot (green = correct, red = wrong, amber = unanswered). At the foot
 * are two action buttons: "Back to Learn" and "Try Again", both of which clear
 * placements and return to the Learn phase.
 *
 * All scene cards start open (expanded) so the student sees their full feedback
 * immediately without having to interact first.
 *
 * @param {Object}   props
 * @param {import('../../data/scenes').Scene[]}    props.scenes       - All scene definitions.
 * @param {import('../App').PlacementsMap}         props.placements   - The student's complete placement state.
 * @param {function(): void}                       props.onReset      - Clears placements and returns to Learn
 *                                                                       (the "Try Again" action).
 * @param {function(): void}                       props.onBackToLearn - Clears placements and returns to Learn
 *                                                                       (the "Back to Learn" action; same
 *                                                                       behaviour, different label).
 * @returns {JSX.Element}
 *
 * @example
 * <ResultsPhase
 *   scenes={scenes}
 *   placements={placements}
 *   onReset={() => { setPlacements({}); setPhase('learn'); }}
 *   onBackToLearn={() => { setPlacements({}); setPhase('learn'); }}
 * />
 */
export default function ResultsPhase({ scenes, placements, onReset, onBackToLearn }) {
  // Initialise all scene accordions as open so feedback is immediately visible.
  const [openScenes, setOpenScenes] = useState(() => scenes.map(() => true));

  /**
   * Toggle a scene result accordion open or closed independently of the others.
   * @param {number} i - Index of the scene in the scenes array.
   */
  const toggleScene = (i) => {
    setOpenScenes(prev => prev.map((v, idx) => idx === i ? !v : v));
  };

  // Compute per-scene and per-hotspot results in a single pass.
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

  /**
   * Return a performance band message appropriate for the given percentage.
   * Four bands: 90%+, 70–89%, 50–69%, below 50%.
   * @param {number} pct - Score as an integer percentage (0–100).
   * @returns {string} Encouraging feedback string.
   */
  const getBandMessage = (pct) => {
    if (pct >= 90) return 'Excellent! You clearly know your hardware.';
    if (pct >= 70) return 'Good work — review the highlighted items.';
    if (pct >= 50) return 'Getting there — go back to the Learn phase and try again.';
    return 'Revisit the Learn phase before trying again.';
  };

  /**
   * Return the CSS custom-property string for the progress bar fill colour,
   * based on the student's percentage score.
   * @param {number} pct - Score as an integer percentage (0–100).
   * @returns {string} A CSS var() expression referencing an accent colour.
   */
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
