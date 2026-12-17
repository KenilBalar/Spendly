export type Category = 'Food' | 'Transport' | 'Shopping' | 'Bills' | 'Fun' | 'Other';

export const CATEGORIES: Category[] = ['Food', 'Transport', 'Shopping', 'Bills', 'Fun', 'Other'];

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string; // ISO date (YYYY-MM-DD)
}
