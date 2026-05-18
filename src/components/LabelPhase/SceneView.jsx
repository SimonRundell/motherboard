import MotherboardSVG from '../scenes/MotherboardSVG';
import PeripheralsSVG from '../scenes/PeripheralsSVG';
import StorageSVG from '../scenes/StorageSVG';
import HotspotMarker from './HotspotMarker';

/**
 * @component SceneView
 * @description Renders the SVG diagram for the current scene and overlays HotspotMarkers.
 * @param {Object} props
 * @param {Object} props.scene - Scene data object
 * @param {Object} props.scenePlacements - { hotspotId: labelId } for this scene
 * @param {function(string): void} props.onPlace - Called with (hotspotId, labelId)
 * @param {function(string): void} props.onUnplace - Called with hotspotId
 */
export default function SceneView({ scene, scenePlacements, onPlace, onUnplace }) {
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
