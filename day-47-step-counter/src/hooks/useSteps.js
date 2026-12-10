import { useState, useMemo } from 'react';
import { MOCK_STEPS } from '../data/mockSteps';

export function useSteps() {
  const [items, setItems] = useState(MOCK_STEPS);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => String(i.label).toLowerCase().includes(q));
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
