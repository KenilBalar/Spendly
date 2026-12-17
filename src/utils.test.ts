import { describe, expect, it } from 'vitest';
import { thisMonth, totalOf, totalsByCategory } from './utils';
import { Expense } from './types';

const sample: Expense[] = [
  { id: '1', title: 'Lunch', amount: 8.5, category: 'Food', date: '2026-12-02' },
  { id: '2', title: 'Groceries', amount: 23.1, category: 'Food', date: '2026-12-10' },
  { id: '3', title: 'Cinema', amount: 12, category: 'Fun', date: '2026-11-28' },
];

describe('utils', () => {
  it('sums all expenses', () => expect(totalOf(sample)).toBe(43.6));
  it('groups by category', () => {
    const t = totalsByCategory(sample);
    expect(t.Food).toBe(31.6);
    expect(t.Fun).toBe(12);
    expect(t.Bills).toBe(0);
  });
  it('filters the current month', () =>
    expect(thisMonth(sample, new Date('2026-12-15')).length).toBe(2));
});
