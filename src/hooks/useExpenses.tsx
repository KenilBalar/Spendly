import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Expense } from '../types';

const STORAGE_KEY = 'spendly.expenses';

interface ExpenseContextValue {
  expenses: Expense[];
  addExpense: (e: Omit<Expense, 'id'>) => void;
  removeExpense: (id: string) => void;
  clearAll: () => void;
}

const ExpenseContext = createContext<ExpenseContextValue | null>(null);

const load = (): Expense[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
};

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e: Omit<Expense, 'id'>) =>
    setExpenses((prev) => [{ ...e, id: crypto.randomUUID() }, ...prev]);
  const removeExpense = (id: string) => setExpenses((prev) => prev.filter((e) => e.id !== id));
  const clearAll = () => setExpenses([]);

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, removeExpense, clearAll }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenses must be used inside ExpenseProvider');
  return ctx;
};
