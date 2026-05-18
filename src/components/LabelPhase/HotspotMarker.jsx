import { useState } from 'react';

/**
 * @component HotspotMarker
 * @description A drop target circle rendered over the SVG scene.
 * Empty state shows "?"; filled state shows the label text and remove button.
 * Filled labels can be dragged back off.
 * @param {Object} props
 * @param {Object} props.hotspot - { id, cx, cy, hint, correctLabelId }
 * @param {Object|null} props.placedLabel - Label object or null
 * @param {Object} props.style - Inline positioning style (top, left as %)
 * @param {function(string): void} props.onDrop - Called with labelId when dropped
 * @param {function(): void} props.onRemove - Called when the placed label is removed
 */
export default function HotspotMarker({ hotspot, placedLabel, style, onDrop, onRemove }) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const labelId = e.dataTransfer.getData('labelId');
    if (labelId) onDrop(labelId);
  };

  const handleLabelDragStart = (e) => {
    e.dataTransfer.setData('labelId', placedLabel.id);
    e.dataTransfer.setData('sourceHotspotId', hotspot.id);
    e.dataTransfer.effectAllowed = 'move';
    // Return label to bank immediately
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
      title={hotspot.hint}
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
            title={`Drag to move: ${placedLabel.text}`}
          >
            {placedLabel.text}
          </div>
          <button
            className="hotspot-marker__remove-btn"
            onClick={(e) => { e.stopPropagation(); onRemove(); }}
            aria-label={`Remove ${placedLabel.text}`}
            title="Remove label"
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
