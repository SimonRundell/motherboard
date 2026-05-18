import { useState } from 'react';
import SceneView from './SceneView';
import LabelBank from './LabelBank';

/**
 * @component LabelPhase
 * @description Manages scene tabs, renders SceneView + LabelBank, and submit button.
 * @param {Object} props
 * @param {Array} props.scenes - All scene data
 * @param {Object} props.placements - { [sceneId]: { [hotspotId]: labelId } }
 * @param {function} props.onPlace - (sceneId, hotspotId, labelId) => void
 * @param {function} props.onUnplace - (sceneId, hotspotId) => void
 * @param {function} props.onSubmit - () => void
 */
export default function LabelPhase({ scenes, placements, onPlace, onUnplace, onSubmit }) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const currentScene = scenes[currentSceneIndex];
  const scenePlacements = placements[currentScene.id] || {};

  // Derive available labels for the bank
  const placedLabelIds = new Set(Object.values(scenePlacements));
  const availableLabels = currentScene.labels.filter(l => !placedLabelIds.has(l.id));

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
        <button
          className="label-phase__submit-btn"
          onClick={onSubmit}
          aria-label="Submit all answers and see results"
        >
          Submit All →
        </button>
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
