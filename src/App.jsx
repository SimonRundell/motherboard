/**
 * @fileoverview Root application component. Owns global state for the active
 * phase ('learn' | 'label' | 'results'), the drag-and-drop placements map,
 * and the light/dark theme. Delegates rendering to phase-specific child
 * components.
 * @module App
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

import { useState } from 'react';
import { scenes } from './data/scenes';
import LearnPhase from './components/LearnPhase/LearnPhase';
import LabelPhase from './components/LabelPhase/LabelPhase';
import ResultsPhase from './components/ResultsPhase/ResultsPhase';
import CMFloatAd from './cmFloatAd';

/**
 * @typedef {'learn'|'label'|'results'} Phase
 * The three sequential phases of the activity.
 * - 'learn'   — slide carousel teaching hardware components
 * - 'label'   — drag-and-drop labelling across three SVG scenes
 * - 'results' — scored summary with per-hotspot feedback
 */

/**
 * @typedef {Object} PlacementsMap
 * Nested map of all student placements keyed first by scene ID then hotspot ID.
 * @property {Object.<string, Object.<string, string>>} [sceneId] - Maps hotspot IDs
 *   to placed label IDs for that scene. A missing key means no label placed.
 *
 * @example
 * // A student who placed 'lbl-cpu' on 'hs-cpu' in the 'motherboard' scene:
 * { motherboard: { 'hs-cpu': 'lbl-cpu' } }
 */

/**
 * @component App
 * @description Root component that orchestrates the three-phase activity.
 * Manages which phase is currently active, the entire placements state for all
 * scenes, and the dark/light theme preference (persisted to localStorage under
 * the key 'hl-theme').
 *
 * Phase transitions:
 * - learn  → label   : student clicks "Start Labelling Activity"
 * - label  → results : student clicks "Submit All"
 * - results → learn  : student clicks "Back to Learn" or "Try Again" (both clear placements)
 *
 * @returns {JSX.Element}
 *
 * @example
 * // Rendered once by main.jsx inside StrictMode:
 * <App />
 */
export default function App() {
  const [phase, setPhase] = useState('learn');
  const [placements, setPlacements] = useState({});

  /** Initialise theme from localStorage, defaulting to dark. */
  const [theme, setTheme] = useState(() => localStorage.getItem('hl-theme') || 'dark');

  /**
   * Toggle between 'dark' and 'light' themes, persisting the choice to
   * localStorage so it survives page reloads.
   */
  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('hl-theme', next);
      return next;
    });
  };

  /**
   * Place a label on a hotspot for a given scene.
   * If another label is on the hotspot, it is replaced (returns to bank automatically
   * because the bank derives from placements).
   * @param {string} sceneId
   * @param {string} hotspotId
   * @param {string} labelId
   */
  const handlePlace = (sceneId, hotspotId, labelId) => {
    setPlacements(prev => ({
      ...prev,
      [sceneId]: {
        ...(prev[sceneId] || {}),
        [hotspotId]: labelId,
      },
    }));
  };

  /**
   * Remove a placed label from a hotspot, returning it to the bank.
   * @param {string} sceneId
   * @param {string} hotspotId
   */
  const handleUnplace = (sceneId, hotspotId) => {
    setPlacements(prev => {
      const sceneMap = { ...(prev[sceneId] || {}) };
      delete sceneMap[hotspotId];
      return { ...prev, [sceneId]: sceneMap };
    });
  };

  /** Advance from the Learn phase to the Label phase. */
  const handleStartLabelling = () => setPhase('label');

  /** Advance from the Label phase to the Results phase. */
  const handleSubmit = () => setPhase('results');

  /** Clear all placements and return to the Learn phase (Try Again). */
  const handleReset = () => { setPlacements({}); setPhase('learn'); };

  /** Clear all placements and return to the Learn phase (Back to Learn). */
  const handleBackToLearn = () => { setPlacements({}); setPhase('learn'); };

  const isDark = theme === 'dark';

  return (
    <div className={`app${isDark ? '' : ' light'}`}>
      <header className="app-header">
        <span className="app-header__logo" role="img" aria-label="Hardware Labeller">🔧</span>
        <h1 className="app-header__title">Hardware Labeller</h1>
        <span className="app-header__subtitle">T-Level Digital — LO 7.1.2</span>
        <div className="app-header__phase-indicator" aria-label="Current phase">
          <span className={phase === 'learn' ? 'active' : ''}>① Learn</span>
          <span className="sep" aria-hidden="true">›</span>
          <span className={phase === 'label' ? 'active' : ''}>② Label</span>
          <span className="sep" aria-hidden="true">›</span>
          <span className={phase === 'results' ? 'active' : ''}>③ Results</span>
        </div>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="theme-toggle__icon" aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
          {isDark ? 'Light' : 'Dark'}
        </button>
      </header>

      {phase === 'learn' && (
        <LearnPhase onComplete={handleStartLabelling} />
      )}
      {phase === 'label' && (
        <LabelPhase
          scenes={scenes}
          placements={placements}
          onPlace={handlePlace}
          onUnplace={handleUnplace}
          onSubmit={handleSubmit}
        />
      )}
      {phase === 'results' && (
        <ResultsPhase
          scenes={scenes}
          placements={placements}
          onReset={handleReset}
          onBackToLearn={handleBackToLearn}
        />
      )}
      <CMFloatAd color='#686868'  />
    </div>
  );
}
