/**
 * @fileoverview HotspotMarker component — a circular drop-target zone rendered
 * absolutely over the SVG diagram. Handles all HTML5 drag-and-drop event logic
 * for its own surface, and allows placed labels to be dragged back off.
 * @module HotspotMarker
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

import { useState } from 'react';

/**
 * @component HotspotMarker
 * @description Renders a single hotspot circle at the percentage position
 * supplied by SceneView. When empty the circle shows a "?" placeholder and
 * accepts drops from DraggableLabel chips. When filled it shows the placed
 * label text (which is itself draggable back off), and a small remove button.
 *
 * The `data-hint` attribute is used by a pure-CSS tooltip (defined in App.css)
 * that appears on hover — no JS required for the tooltip itself.
 *
 * @param {Object}          props
 * @param {import('../../data/scenes').Hotspot} props.hotspot     - Hotspot definition.
 * @param {import('../../data/scenes').Label|null} props.placedLabel - Currently placed
 *   label object, or null if empty.
 * @param {Object}          props.style      - CSS position object (`{ top, left }`) as
 *   percentage strings, computed by SceneView from viewBox coordinates.
 * @param {function(string): void} props.onDrop   - Called with the dragged labelId when
 *   a label is successfully dropped onto this hotspot.
 * @param {function(): void}       props.onRemove - Called when the placed label is
 *   removed (either via the × button or by dragging the label away).
 * @returns {JSX.Element}
 *
 * @example
 * <HotspotMarker
 *   hotspot={hotspot}
 *   placedLabel={null}
 *   style={{ left: '23%', top: '40%' }}
 *   onDrop={(labelId) => onPlace(hotspot.id, labelId)}
 *   onRemove={() => onUnplace(hotspot.id)}
 * />
 */
export default function HotspotMarker({ hotspot, placedLabel, style, onDrop, onRemove }) {
  const [isDragOver, setIsDragOver] = useState(false);

  /**
   * Allow a drag operation to land on this hotspot by calling preventDefault,
   * and set the visual drag-over state.
   * @param {DragEvent} e
   */
  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  /** Clear the drag-over visual highlight when the dragged item leaves. */
  const handleDragLeave = () => setIsDragOver(false);

  /**
   * Handle a label being dropped onto this hotspot. Extract the labelId from
   * the drag data transfer and forward it to the onDrop callback.
   * @param {DragEvent} e
   */
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const labelId = e.dataTransfer.getData('labelId');
    if (labelId) onDrop(labelId);
  };

  /**
   * Handle the user starting to drag a label that is already placed on this
   * hotspot. Sets the label's id into the data transfer so the destination
   * hotspot (or label bank) can identify it, then immediately calls onRemove
   * so the label vacates this hotspot and returns to the bank state —
   * achieving a "move" rather than a "copy".
   * @param {DragEvent} e
   */
  const handleLabelDragStart = (e) => {
    e.dataTransfer.setData('labelId', placedLabel.id);
    // sourceHotspotId is stored for potential future use (e.g. swap behaviour).
    e.dataTransfer.setData('sourceHotspotId', hotspot.id);
    e.dataTransfer.effectAllowed = 'move';
    // Optimistically remove from this hotspot before the drop completes so
    // the label appears back in the bank immediately during the drag gesture.
    onRemove();
  };

  const filled = !!placedLabel;

  return (
    <div
      className={[
        'hotspot-marker',
        filled ? 'hotspot-marker--filled' : 'hotspot-marker--empty',
        isDragOver ? 'hotspot-marker--drag-over' : '',
      ].filter(Boolean).join(' ')}
      style={style}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-hint={hotspot.hint}
      aria-label={filled ? `${hotspot.hint}: ${placedLabel.text}` : `Drop zone: ${hotspot.hint}`}
      role="region"
    >
      {filled ? (
        <>
          <div
            className="hotspot-marker__text"
            draggable
            onDragStart={handleLabelDragStart}
            aria-label={`Drag to move: ${placedLabel.text}`}
          >
            {placedLabel.text}
          </div>
          <button
            className="hotspot-marker__remove-btn"
            onClick={(e) => { e.stopPropagation(); onRemove(); }}
            aria-label={`Remove ${placedLabel.text}`}
          >
            ✕
          </button>
        </>
      ) : (
        <span aria-hidden="true">?</span>
      )}
    </div>
  );
}
