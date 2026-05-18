/**
 * @fileoverview LabelPhase component — the second phase of the activity.
 * Manages scene tab selection, derives the available label pool for the current
 * scene, and composes SceneView and LabelBank into the complete labelling UI.
 * @module LabelPhase
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

import { useState } from 'react';
import SceneView from './SceneView';
import LabelBank from './LabelBank';

/**
 * @component LabelPhase
 * @description Renders the Label phase: a toolbar with scene tabs and a submit
 * button, a scene description bar, the SVG diagram with hotspot overlays
 * (SceneView), and the label bank (LabelBank).
 *
 * The available label pool is derived reactively: for the current scene it
 * filters out any label whose id already appears as a value in scenePlacements.
 * This means a label disappears from the bank the moment it is dropped onto a
 * hotspot and reappears the moment it is removed.
 *
 * Scene tabs show a filled dot indicator when at least one hotspot in that
 * scene has been answered, giving the student an at-a-glance progress signal.
 *
 * @param {Object}   props
 * @param {import('../../data/scenes').Scene[]}        props.scenes     - All scene definitions.
 * @param {import('../App').PlacementsMap}             props.placements - Current placement state for all scenes.
 * @param {function(string, string, string): void}     props.onPlace    - Called with (sceneId, hotspotId, labelId)
 *   when a label is dropped onto a hotspot.
 * @param {function(string, string): void}             props.onUnplace  - Called with (sceneId, hotspotId)
 *   when a label is removed from a hotspot.
 * @param {function(): void}                           props.onSubmit   - Called when "Submit All" is clicked.
 * @returns {JSX.Element}
 *
 * @example
 * <LabelPhase
 *   scenes={scenes}
 *   placements={placements}
 *   onPlace={(sceneId, hotspotId, labelId) => handlePlace(sceneId, hotspotId, labelId)}
 *   onUnplace={(sceneId, hotspotId) => handleUnplace(sceneId, hotspotId)}
 *   onSubmit={() => setPhase('results')}
 * />
 */
export default function LabelPhase({ scenes, placements, onPlace, onUnplace, onSubmit }) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const isLastScene = currentSceneIndex === scenes.length - 1;
  const currentScene = scenes[currentSceneIndex];
  const scenePlacements = placements[currentScene.id] || {};

  // Build a Set of label IDs that are already placed so we can efficiently
  // filter the full label list down to only the unplaced (available) labels.
  const placedLabelIds = new Set(Object.values(scenePlacements));
  const availableLabels = currentScene.labels.filter(l => !placedLabelIds.has(l.id));

  /**
   * Return true if the given scene has at least one label placed anywhere.
   * Used to decide whether to show the filled tab-dot indicator.
   * @param {import('../../data/scenes').Scene} scene
   * @returns {boolean}
   */
  const hasAnyPlacement = (scene) => {
    const sp = placements[scene.id] || {};
    return Object.keys(sp).length > 0;
  };

  return (
    <div className="label-phase">
      <div className="label-phase__toolbar">
        <div className="label-phase__scene-tabs" role="tablist" aria-label="Scenes">
          {scenes.map((scene, i) => (
            <button
              key={scene.id}
              className={`label-phase__tab${currentSceneIndex === i ? ' label-phase__tab--active' : ''}`}
              onClick={() => setCurrentSceneIndex(i)}
              role="tab"
              aria-selected={currentSceneIndex === i}
              aria-label={scene.title}
            >
              <span className={`label-phase__tab-dot${hasAnyPlacement(scene) ? ' label-phase__tab-dot--filled' : ''}`} aria-hidden="true"/>
              {scene.title}
            </button>
          ))}
        </div>
        {isLastScene && (
          <button
            className="label-phase__submit-btn"
            onClick={onSubmit}
            aria-label="Submit all answers and see results"
          >
            Submit All →
          </button>
        )}
      </div>

      <div className="label-phase__scene-description" aria-live="polite">
        {currentScene.description}
      </div>

      <SceneView
        scene={currentScene}
        scenePlacements={scenePlacements}
        onPlace={(hotspotId, labelId) => onPlace(currentScene.id, hotspotId, labelId)}
        onUnplace={(hotspotId) => onUnplace(currentScene.id, hotspotId)}
      />

      <LabelBank labels={availableLabels} />
    </div>
  );
}
