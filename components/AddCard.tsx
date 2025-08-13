import { useState } from 'react';
import { useBoardStore } from '../store/boardStore';

export default function AddCard({ columnId }: { columnId: string }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const addCard = useBoardStore((s) => s.addCard);

  const submit = () => {
    const t = title.trim();
    if (!t) return;
    addCard(columnId, t);
    setTitle('');
    setOpen(false);
  };

  if (!open) {
    return (
      <button className="w-full text-left text-sm text-gray-600 hover:text-gray-900" onClick={() => setOpen(true)}>
        + Add a card
      </button>
    );
  }

  return (
    <div className="mt-2 space-y-2">
      <textarea
        className="input"
        rows={3}
        placeholder="Enter a title for this card..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div className="flex items-center gap-2">
        <button className="btn" onClick={submit}>Add card</button>
        <button className="text-sm text-gray-600 hover:text-gray-900" onClick={() => setOpen(false)}>Cancel</button>
      </div>
    </div>
  );
}
