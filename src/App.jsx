import { useState } from 'react';
import { scenes } from './data/scenes';
import LearnPhase from './components/LearnPhase/LearnPhase';
import LabelPhase from './components/LabelPhase/LabelPhase';
import ResultsPhase from './components/ResultsPhase/ResultsPhase';

/**
 * @component App
 * @description Root component managing phase state and placement state.
 * Phases: 'learn' | 'label' | 'results'
 */
export default function App() {
  const [phase, setPhase] = useState('learn');
  const [placements, setPlacements] = useState({});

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

  const handleStartLabelling = () => setPhase('label');
  const handleSubmit = () => setPhase('results');
  const handleReset = () => { setPlacements({}); setPhase('learn'); };
  const handleBackToLearn = () => { setPlacements({}); setPhase('learn'); };

  return (
    <div className="app">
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
    </div>
  );
}
