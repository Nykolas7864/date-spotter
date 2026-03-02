import { useState, useEffect } from 'react';
import type { DateSearchResponse } from '../../types/index.ts';
import { DateSpotCard } from './DateSpotCard.tsx';
import { LoadingSkeleton } from './LoadingSkeleton.tsx';
import { EmptyState } from './EmptyState.tsx';

interface ResultsSectionProps {
  results: DateSearchResponse | null;
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  canLoadMore: boolean;
  onLoadMore: () => void;
}

export function ResultsSection({ results, isLoading, isLoadingMore, error, canLoadMore, onLoadMore }: ResultsSectionProps) {
  const [vibeExpanded, setVibeExpanded] = useState(false);

  // Reset vibe expansion when new results arrive
  useEffect(() => {
    setVibeExpanded(false);
  }, [results?.searchSummary]);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <div className="text-4xl mb-3">😔</div>
        <h3 className="text-lg font-semibold text-text-primary mb-1">Something went wrong</h3>
        <p className="text-sm text-text-secondary/60">{error}</p>
      </div>
    );
  }

  if (!results) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-4">
      {/* Summary header */}
      <div className="text-center space-y-2">
        <p className="text-sm font-medium text-accent-light">{results.searchSummary}</p>
        <div>
          <p className={`text-xs font-medium text-cyan-700 ${vibeExpanded ? '' : 'line-clamp-2'}`}>
            {results.vibeDescription}
          </p>
          {results.vibeDescription.length > 150 && (
            <button
              type="button"
              onClick={() => setVibeExpanded((prev) => !prev)}
              className="text-xs text-primary hover:text-primary-hover font-medium mt-1 cursor-pointer transition-colors duration-200"
            >
              {vibeExpanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>
      </div>

      {/* Spot cards */}
      {results.spots.map((spot, index) => (
        <DateSpotCard key={spot.rank} spot={spot} index={index} />
      ))}

      {/* Show More button */}
      {isLoadingMore && (
        <div className="text-center py-4">
          <p className="text-sm text-primary font-medium animate-pulse">Finding more spots...</p>
        </div>
      )}

      {canLoadMore && !isLoadingMore && (
        <button
          type="button"
          onClick={onLoadMore}
          className="w-full rounded-xl py-3 text-sm font-semibold
                     bg-surface border border-border text-primary
                     hover:bg-surface-hover hover:border-primary/30
                     transition-all duration-300 cursor-pointer
                     shadow-sm hover:shadow-md"
        >
          Show More Spots
        </button>
      )}
    </div>
  );
}
