/**
 * @fileoverview LabelBank component — the scrollable strip at the bottom of the
 * label phase that holds all unplaced label chips for the current scene. Also
 * acts as a drop target so that labels dragged back off hotspots land somewhere
 * visible (though the actual state update happens in HotspotMarker on dragstart,
 * not here on drop).
 * @module LabelBank
 * @author Simon Rundell
 * @license CC-BY-NC-SA-4.0
 */

import { useState } from 'react';
import DraggableLabel from './DraggableLabel';

/**
 * @component LabelBank
 * @description Renders the horizontal pool of unplaced DraggableLabel chips.
 * Receives only the currently available (unplaced) labels — the filtering is
 * done by LabelPhase, which derives availableLabels by diffing the full label
 * list against the current scenePlacements values.
 *
 * The bank is also a drop target. When a label is dragged back from a hotspot,
 * HotspotMarker already calls onRemove on dragstart (causing the label to
 * reappear in the available list before the drop occurs), so the handleDrop
 * here only needs to accept the event to prevent browser "cancel" animation —
 * no additional state update is needed.
 *
 * @param {Object}   props
 * @param {import('../../data/scenes').Label[]} props.labels - The subset of
 *   labels that are not yet placed on any hotspot in the current scene.
 * @returns {JSX.Element}
 *
 * @example
 * <LabelBank labels={availableLabels} />
 */
export default function LabelBank({ labels }) {
  const [isDragOver, setIsDragOver] = useState(false);

  /**
   * Allow drops onto the bank by calling preventDefault, and highlight the
   * bank strip with the drag-over modifier class.
   * @param {DragEvent} e
   */
  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  /** Remove the drag-over highlight when the drag leaves the bank area. */
  const handleDragLeave = () => setIsDragOver(false);

  /**
   * Accept the drop event to prevent the browser's "not allowed" animation.
   * The label is already returned to the available pool by HotspotMarker's
   * dragstart handler calling onRemove, so no state change is needed here.
   * @param {DragEvent} e
   */
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    // State update is handled upstream in HotspotMarker.handleLabelDragStart.
  };

  return (
    <div
      className={`label-bank${isDragOver ? ' label-bank--drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label="Label bank — drag labels onto the diagram"
    >
      <div className="label-bank__title">Labels — drag onto diagram</div>
      <div className="label-bank__pool" role="list">
        {labels.length === 0 ? (
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>All labels placed!</span>
        ) : (
          labels.map(label => (
            <div key={label.id} role="listitem">
              <DraggableLabel label={label} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
