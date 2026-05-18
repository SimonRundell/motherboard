/**
 * @fileoverview SceneView component — renders the SVG diagram for the active
 * scene and overlays absolutely-positioned HotspotMarker elements. SVG viewBox
 * coordinates are converted to percentage-based CSS positions so the layout
 * remains responsive regardless of container size.
 * @module SceneView
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

import MotherboardSVG from '../scenes/MotherboardSVG';
import PeripheralsSVG from '../scenes/PeripheralsSVG';
import StorageSVG from '../scenes/StorageSVG';
import HotspotMarker from './HotspotMarker';

/**
 * @component SceneView
 * @description Renders the SVG diagram for the active scene (selected via a
 * string-keyed lookup map) and overlays one HotspotMarker per hotspot in the
 * scene data. Hotspot positions defined in SVG viewBox units are converted to
 * percentage-based CSS `top`/`left` values so the markers track the diagram
 * elements correctly at any container size.
 *
 * In light mode, the parent `.app.light` applies a CSS filter to the SVG
 * wrapper (`invert + hue-rotate`) to keep the dark schematic artwork readable
 * against the light background without requiring separate light-mode SVGs.
 *
 * @param {Object}   props
 * @param {import('../../data/scenes').Scene}          props.scene            - Scene definition.
 * @param {Object.<string, string>}                    props.scenePlacements  - Current placements
 *   for this scene: `{ [hotspotId]: labelId }`.
 * @param {function(string, string): void}             props.onPlace          - Called with
 *   (hotspotId, labelId) when a label is successfully dropped.
 * @param {function(string): void}                     props.onUnplace        - Called with
 *   hotspotId when a placed label is removed.
 * @returns {JSX.Element}
 *
 * @example
 * <SceneView
 *   scene={currentScene}
 *   scenePlacements={placements[currentScene.id] || {}}
 *   onPlace={(hotspotId, labelId) => onPlace(hotspotId, labelId)}
 *   onUnplace={(hotspotId) => onUnplace(hotspotId)}
 * />
 */
export default function SceneView({ scene, scenePlacements, onPlace, onUnplace }) {
  // Map scene.svgComponent string values to actual React components.
  // Adding a new scene SVG only requires extending this object.
  const svgMap = { MotherboardSVG, PeripheralsSVG, StorageSVG };
  const SvgComponent = svgMap[scene.svgComponent];

  const vbW = scene.viewBoxWidth;
  const vbH = scene.viewBoxHeight;

  /**
   * Convert SVG coordinates to percentage-based position.
   * @param {number} cx
   * @param {number} cy
   * @returns {{ left: string, top: string }}
   */
  const toPercent = (cx, cy) => ({
    left: `${(cx / vbW) * 100}%`,
    top:  `${(cy / vbH) * 100}%`,
  });

  return (
    <div className="scene-view">
      <div className="scene-view__svg-wrap">
        <SvgComponent />
      </div>

      {scene.hotspots.map(hotspot => {
        const placedLabelId = scenePlacements[hotspot.id] || null;
        const placedLabel = placedLabelId
          ? scene.labels.find(l => l.id === placedLabelId) || null
          : null;

        return (
          <HotspotMarker
            key={hotspot.id}
            hotspot={hotspot}
            placedLabel={placedLabel}
            style={toPercent(hotspot.cx, hotspot.cy)}
            onDrop={(labelId) => onPlace(hotspot.id, labelId)}
            onRemove={() => onUnplace(hotspot.id)}
          />
        );
      })}
    </div>
  );
}
