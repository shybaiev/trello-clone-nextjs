import { Droppable } from '@hello-pangea/dnd';
import { Column as ColumnType } from '../store/boardStore';
import CardItem from './CardItem';
import AddCard from './AddCard';

export default function Column({ column }: { column: ColumnType }) {
  return (
    <div className="w-72">
      <div className="bg-gray-200 rounded-xl p-3">
        <h2 className="font-semibold mb-3">{column.title}</h2>
        <Droppable droppableId={column.id}>
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="min-h-[20px]"
            >
              {column.cards.map((card, index) => (
                <CardItem
                  key={card.id}
                  cardId={card.id}
                  title={card.title}
                  index={index}
                  columnId={column.id}
                />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
        <div className="mt-2">
          <AddCard columnId={column.id} />
        </div>
      </div>
    </div>
  );
}
