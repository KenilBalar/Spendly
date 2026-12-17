import { Capacitor } from '@capacitor/core';
import { Expense } from './types';

// Backend address.
// - Browser and iOS simulator run on the Mac itself, so "localhost" reaches the backend.
// - The Android emulator sees the Mac as 10.0.2.2 ("localhost" would be the emulator itself).
// - For a real phone, set VITE_API_URL in a .env file to the Mac's local IP address.
const defaultUrl =
  Capacitor.getPlatform() === 'android' ? 'http://10.0.2.2:8000' : 'http://localhost:8000';

export const API_URL = import.meta.env.VITE_API_URL || defaultUrl;

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(typeof body.detail === 'string' ? body.detail : `Request failed (${res.status})`);
  }
  return res.status === 204 ? (undefined as T) : res.json();
}

export const api = {
  list: () => request<Expense[]>('/expenses'),
  create: (e: Omit<Expense, 'id'>) => request<Expense>('/expenses', { method: 'POST', body: JSON.stringify(e) }),
  remove: (id: number) => request<void>(`/expenses/${id}`, { method: 'DELETE' }),
  clear: () => request<void>('/expenses', { method: 'DELETE' }),
};
