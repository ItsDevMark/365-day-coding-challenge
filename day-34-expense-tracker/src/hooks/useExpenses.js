import { useState, useMemo } from 'react';

export function useExpenses(initial = []) {
  const [items, setItems] = useState(initial);

  const addExpense = (entry) => setItems((prev) => [{ id: Date.now().toString(), ...entry }, ...prev]);
  const deleteExpense = (id) => setItems((prev) => prev.filter((item) => item.id !== id));

  const totals = useMemo(() => items.reduce((acc, item) => {
    item.isIncome ? (acc.income += item.amount) : (acc.expense += item.amount);
    acc.balance = acc.income - acc.expense;
    return acc;
  }, { income: 0, expense: 0, balance: 0 }), [items]);

  return { items, addExpense, deleteExpense, totals };
}
