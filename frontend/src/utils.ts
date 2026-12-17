import { Category, Expense } from './types';

export const formatEuro = (value: number): string =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(value);

export const totalOf = (expenses: Expense[]): number =>
  Math.round(expenses.reduce((sum, e) => sum + e.amount, 0) * 100) / 100;

export const totalsByCategory = (expenses: Expense[]): Record<Category, number> => {
  const result = { Food: 0, Transport: 0, Shopping: 0, Bills: 0, Fun: 0, Other: 0 } as Record<Category, number>;
  for (const e of expenses) result[e.category] = Math.round((result[e.category] + e.amount) * 100) / 100;
  return result;
};

export const thisMonth = (expenses: Expense[], today = new Date()): Expense[] => {
  const prefix = today.toISOString().slice(0, 7);
  return expenses.filter((e) => e.date.startsWith(prefix));
};
