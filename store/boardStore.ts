import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface Card {
  id: string;
  title: string;
}

export interface Column {
  id: string;
  title: string;
  cards: Card[];
}

interface BoardState {
  columns: Column[];
  addCard: (columnId: string, title: string) => void;
  removeCard: (columnId: string, cardId: string) => void;
  moveCard: (sourceCol: string, destCol: string, cardId: string, destIndex: number) => void;
}

const initialColumns: Column[] = [
  { id: 'todo', title: 'To Do', cards: [{ id: '1', title: 'First task' }, { id: '2', title: 'Second task' }] },
  { id: 'inprogress', title: 'In Progress', cards: [] },
  { id: 'done', title: 'Done', cards: [] },
];

export const useBoardStore = create<BoardState>()(
  persist(
    (set) => ({
      columns: initialColumns,
      addCard: (columnId, title) =>
        set((state) => {
          const columns = state.columns.map((c) =>
            c.id === columnId ? { ...c, cards: [...c.cards, { id: crypto.randomUUID(), title }] } : c
          );
          return { columns };
        }),
      removeCard: (columnId, cardId) =>
        set((state) => {
          const columns = state.columns.map((c) =>
            c.id === columnId ? { ...c, cards: c.cards.filter((card) => card.id !== cardId) } : c
          );
          return { columns };
        }),
      moveCard: (sourceCol, destCol, cardId, destIndex) =>
        set((state) => {
          const columns = state.columns.map((c) => ({ ...c, cards: [...c.cards] }));
          const source = columns.find((c) => c.id === sourceCol)!;
          const dest = columns.find((c) => c.id === destCol)!;
          const cardIndex = source.cards.findIndex((c) => c.id === cardId);
          if (cardIndex === -1) return state;
          const [card] = source.cards.splice(cardIndex, 1);
          dest.cards.splice(destIndex, 0, card);
          return { columns };
        }),
    }),
    {
      name: 'trello-clone-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ columns: state.columns }),
    }
  )
);
