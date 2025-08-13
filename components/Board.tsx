import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { useBoardStore } from '../store/boardStore';
import Column from './Column';

export default function Board() {
  const columns = useBoardStore((s) => s.columns);
  const moveCard = useBoardStore((s) => s.moveCard);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) return;
    moveCard(source.droppableId, destination.droppableId, draggableId, destination.index);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 p-4 overflow-x-auto">
        {columns.map((col) => (
          <Column key={col.id} column={col} />
        ))}
      </div>
    </DragDropContext>
  );
}
