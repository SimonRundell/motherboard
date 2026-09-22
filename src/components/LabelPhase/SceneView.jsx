/**
 * @fileoverview SceneView component — renders the diagram for the active
 * scene (an SVG component, or a photographic `<img>` when the scene declares
 * `scene.image`) and overlays absolutely-positioned HotspotMarker elements.
 * Diagram-space coordinates (SVG viewBox units, or source image pixels) are
 * converted to pixel-based CSS positions against the diagram's actual
 * rendered content box, so the markers track the diagram elements correctly
 * at any container size — including when the container's aspect ratio
 * doesn't match the diagram's, which would otherwise letterbox the visible
 * content away from a naive percentage-of-container calculation.
 * @module SceneView
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

import { useEffect, useRef, useState } from 'react';
import MotherboardSVG from '../scenes/MotherboardSVG';
import PeripheralsSVG from '../scenes/PeripheralsSVG';
import StorageSVG from '../scenes/StorageSVG';
import HotspotMarker from './HotspotMarker';

/**
 * @component SceneView
 * @description Renders the diagram for the active scene (an SVG component
 * selected via a string-keyed lookup map, or a photo when `scene.image` is
 * set) and overlays one HotspotMarker per hotspot in the scene data.
 *
 * Both the SVG (`preserveAspectRatio="xMidYMid meet"`) and the photo
 * (`object-fit: contain`) scale to fit their wrapper while preserving their
 * own aspect ratio, which letterboxes the visible content inside the wrapper
 * whenever the wrapper's aspect ratio differs from the diagram's. A
 * ResizeObserver on the outer `.scene-view` container recomputes that visible
 * content box (offset + size) on every resize, and hotspot positions are
 * calculated in pixels against that box rather than as a naive percentage of
 * the container — keeping markers pinned to the correct diagram features
 * regardless of window shape.
 *
 * In light mode, the parent `.app.light` applies a CSS filter to the SVG
 * wrapper (`invert + hue-rotate`) to keep the dark schematic artwork readable
 * against the light background without requiring separate light-mode SVGs.
 * Photographic scenes (`scene.image`) render in a separate `__img-wrap`
 * class that the light-mode filter does not target, so photo colours stay
 * true in both themes.
 *
 * A hotspot with a `requires` field (see the Hotspot typedef) is withheld
 * from rendering until the hotspot it names holds its own correct label.
 * This drives sequenced placements that share coordinates with their
 * prerequisite — e.g. the Air Cooler hotspot sits at the same cx/cy as the
 * CPU hotspot and only appears, stacked visually on top of it, once the CPU
 * has been correctly placed.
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

  const containerRef = useRef(null);
  // The diagram's actual rendered content box within .scene-view, in pixels.
  const [box, setBox] = useState({ left: 0, top: 0, width: 0, height: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    /** Recompute the letterboxed content box for the current container size. */
    const recompute = () => {
      const { width: cw, height: ch } = el.getBoundingClientRect();
      if (!cw || !ch) return;
      const containerRatio = cw / ch;
      const contentRatio = vbW / vbH;
      let width, height;
      if (containerRatio > contentRatio) {
        // Container is relatively wider than the diagram — height-limited, pillarboxed.
        height = ch;
        width = ch * contentRatio;
      } else {
        // Container is relatively taller than the diagram — width-limited, letterboxed.
        width = cw;
        height = cw / contentRatio;
      }
      setBox({ left: (cw - width) / 2, top: (ch - height) / 2, width, height });
    };

    recompute();
    const observer = new ResizeObserver(recompute);
    observer.observe(el);
    return () => observer.disconnect();
  }, [vbW, vbH]);

  /**
   * Convert diagram-space coordinates to a pixel position within the
   * diagram's actual rendered content box (not the raw container box).
   * @param {number} cx
   * @param {number} cy
   * @returns {{ left: string, top: string }}
   */
  const toPosition = (cx, cy) => ({
    left: `${box.left + (cx / vbW) * box.width}px`,
    top:  `${box.top + (cy / vbH) * box.height}px`,
  });

  /**
   * A hotspot with `requires` only becomes visible once the prerequisite
   * hotspot holds its own correct label.
   * @param {import('../../data/scenes').Hotspot} hotspot
   * @returns {boolean}
   */
  const isHotspotUnlocked = (hotspot) => {
    if (!hotspot.requires) return true;
    const prerequisite = scene.hotspots.find(h => h.id === hotspot.requires);
    return !!prerequisite && scenePlacements[prerequisite.id] === prerequisite.correctLabelId;
  };

  return (
    <div className="scene-view" ref={containerRef}>
      {scene.image ? (
        <div className="scene-view__img-wrap">
          <img src={scene.image} alt={scene.title} />
        </div>
      ) : (
        <div className="scene-view__svg-wrap">
          <SvgComponent />
        </div>
      )}

      {scene.hotspots.filter(isHotspotUnlocked).map(hotspot => {
        const placedLabelId = scenePlacements[hotspot.id] || null;
        const placedLabel = placedLabelId
          ? scene.labels.find(l => l.id === placedLabelId) || null
          : null;

        return (
          <HotspotMarker
            key={hotspot.id}
            hotspot={hotspot}
            placedLabel={placedLabel}
            style={toPosition(hotspot.cx, hotspot.cy)}
            onDrop={(labelId) => onPlace(hotspot.id, labelId)}
            onRemove={() => onUnplace(hotspot.id)}
          />
        );
      })}
    </div>
  );
}
