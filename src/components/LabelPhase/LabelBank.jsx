import { useState } from 'react';
import DraggableLabel from './DraggableLabel';

/**
 * @component LabelBank
 * @description Pool of draggable labels for the current scene.
 * Also acts as a drop target so labels can be returned.
 * @param {Object} props
 * @param {Array} props.labels - Available (unplaced) Label objects
 */
export default function LabelBank({ labels }) {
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
    // Labels are returned by onRemove in HotspotMarker on dragstart,
    // so no action needed here — just accept the drop.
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
