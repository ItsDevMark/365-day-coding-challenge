import { useState, useMemo } from 'react';
import { MOCK_GROCERIES } from '../data/mockGroceries';

export function useGroceries() {
  const [items, setItems] = useState(MOCK_GROCERIES);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => String(i.item).toLowerCase().includes(q));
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
