import { useState, useMemo } from 'react';
import { MOCK_FORECAST } from '../data/mockForecast';

export function useForecast() {
  const [items, setItems] = useState(MOCK_FORECAST);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => String(i.day).toLowerCase().includes(q));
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
