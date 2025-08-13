import { Draggable } from '@hello-pangea/dnd';
import { useBoardStore } from '../store/boardStore';

interface Props {
  cardId: string;
  title: string;
  index: number;
  columnId: string;
}

export default function CardItem({ cardId, title, index, columnId }: Props) {
  const removeCard = useBoardStore((s) => s.removeCard);
  return (
    <Draggable draggableId={cardId} index={index}>
      {(provided) => (
        <div
          className="card mb-2"
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm">{title}</p>
            <button
              className="text-xs text-gray-500 hover:text-red-600"
              onClick={() => removeCard(columnId, cardId)}
              aria-label="Remove card"
              title="Remove card"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </Draggable>
  );
}
