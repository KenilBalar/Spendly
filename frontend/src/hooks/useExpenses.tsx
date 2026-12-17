import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../api';
import { Expense } from '../types';

interface ExpenseContextValue {
  expenses: Expense[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  addExpense: (e: Omit<Expense, 'id'>) => Promise<void>;
  removeExpense: (id: number) => Promise<void>;
  clearAll: () => Promise<void>;
}

const ExpenseContext = createContext<ExpenseContextValue | null>(null);

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setExpenses(await api.list());
      setError(null);
    } catch {
      setError('Could not reach the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const addExpense = async (e: Omit<Expense, 'id'>) => {
    const created = await api.create(e);
    setExpenses((prev) => [created, ...prev]);
  };

  const removeExpense = async (id: number) => {
    await api.remove(id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const clearAll = async () => {
    await api.clear();
    setExpenses([]);
  };

  return (
    <ExpenseContext.Provider value={{ expenses, loading, error, reload, addExpense, removeExpense, clearAll }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenses must be used inside ExpenseProvider');
  return ctx;
};
