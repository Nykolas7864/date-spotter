import { useState } from 'react';
import type { DateSearchRequest, DateSearchResponse } from '../types/index.ts';
import { findDates } from '../services/api.ts';

const MAX_SPOTS = 20;

export function useDateSearch() {
  const [results, setResults] = useState<DateSearchResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchDates = async (request: DateSearchRequest) => {
    setResults(null);
    setIsLoading(true);
    setError(null);

    try {
      const data = await findDates(request);
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const loadMore = async (request: DateSearchRequest) => {
    if (!results || results.spots.length >= MAX_SPOTS) return;

    setIsLoadingMore(true);
    setError(null);

    try {
      const excludeNames = results.spots.map((s) => s.name);
      const startRank = results.spots.length + 1;

      const data = await findDates({
        ...request,
        excludeNames,
        startRank,
      });

      setResults((prev) => {
        if (!prev) return data;
        return {
          ...prev,
          spots: [...prev.spots, ...data.spots],
        };
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load more spots');
    } finally {
      setIsLoadingMore(false);
    }
  };

  const canLoadMore = results !== null && results.spots.length < MAX_SPOTS && !isLoading && !isLoadingMore;

  return { results, isLoading, isLoadingMore, error, searchDates, loadMore, canLoadMore };
}
