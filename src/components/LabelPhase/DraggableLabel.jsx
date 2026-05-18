/**
 * @fileoverview DraggableLabel component — a pill-shaped chip in the label
 * bank that the student can drag onto a hotspot marker on the SVG diagram.
 * Uses native HTML5 drag-and-drop via the `draggable` attribute and the
 * `ondragstart` / `ondragend` events.
 * @module DraggableLabel
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

/**
 * @component DraggableLabel
 * @description Renders a single draggable label chip. On drag start, stores
 * the label's id in the DataTransfer object so that HotspotMarker can retrieve
 * it on drop. Also adds a CSS class during drag to apply reduced opacity,
 * giving visual feedback that the chip is in flight.
 *
 * The element has `role="button"` and `tabIndex={0}` so it is reachable by
 * keyboard users (though keyboard-based placement is handled separately via
 * the hotspot remove button — full keyboard DnD is a progressive enhancement).
 *
 * @param {Object}   props
 * @param {import('../../data/scenes').Label} props.label - The label to render.
 * @returns {JSX.Element}
 *
 * @example
 * <DraggableLabel label={{ id: 'lbl-cpu', text: 'CPU (Processor)' }} />
 */
export default function DraggableLabel({ label }) {
  /**
   * Initiate a drag operation: store the label id in the data transfer payload
   * and apply the 'dragging' CSS class for visual opacity feedback.
   * @param {DragEvent} e
   */
  const handleDragStart = (e) => {
    e.dataTransfer.setData('labelId', label.id);
    e.dataTransfer.effectAllowed = 'move';
    // Add class directly to the DOM element rather than using state to avoid
    // a re-render mid-drag, which can interrupt the browser's drag ghost image.
    e.currentTarget.classList.add('dragging');
  };

  /**
   * Remove the 'dragging' CSS class once the drag gesture ends (whether
   * dropped successfully or cancelled).
   * @param {DragEvent} e
   */
  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove('dragging');
  };

  return (
    <div
      className="draggable-label"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      title={label.text}
      aria-label={`Drag label: ${label.text}`}
      role="button"
      tabIndex={0}
    >
      {label.text}
    </div>
  );
}
