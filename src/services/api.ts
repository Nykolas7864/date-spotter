import type { DateSearchRequest, DateSearchResponse } from '../types/index.ts';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function findDates(request: DateSearchRequest): Promise<DateSearchResponse> {
  const response = await fetch(`${API_BASE}/find-dates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to find date spots');
  }

  return response.json();
}
