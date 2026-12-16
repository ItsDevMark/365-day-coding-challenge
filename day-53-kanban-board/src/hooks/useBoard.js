import { useState, useMemo } from 'react';
import { MOCK_BOARD } from '../data/mockBoard';

export function useBoard() {
  const [items, setItems] = useState(MOCK_BOARD);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => String(i.title).toLowerCase().includes(q));
  }, [items, query]);

  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, active: !i.active } : i))
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return { items: filtered, query, setQuery, toggleItem, removeItem };
}
