import { useState } from 'react';

export function useHabits(initial = []) {
  const [habits, setHabits] = useState(initial);
  const toggle = (id) => setHabits((prev) => prev.map((h) =>
    h.id === id ? { ...h, done: !h.done, streak: !h.done ? h.streak + 1 : Math.max(0, h.streak - 1) } : h
  ));
  return { habits, toggle };
}
