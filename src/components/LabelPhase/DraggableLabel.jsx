/**
 * @component DraggableLabel
 * @description A single draggable label chip used in the label bank.
 * @param {Object} props
 * @param {Object} props.label - Label object { id, text }
 */
export default function DraggableLabel({ label }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('labelId', label.id);
    e.dataTransfer.effectAllowed = 'move';
    e.currentTarget.classList.add('dragging');
  };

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
