import type { DateSpotRecommendation } from '../../types/index.ts';
import { NearbyBadge } from './NearbyBadge.tsx';

interface DateSpotCardProps {
  spot: DateSpotRecommendation;
  index: number;
}

function ScoreBar({ label, score, max = 10, variant = 'date' }: { label: string; score: number; max?: number; variant?: 'date' | 'vibe' }) {
  const percentage = Math.min((score / max) * 100, 100);
  const gradientClass = variant === 'vibe' ? 'score-gradient-vibe' : 'score-gradient-date';

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-text-secondary w-20 shrink-0">{label}</span>
      <div className="flex-1 h-2 rounded-full bg-primary-muted/40 overflow-hidden">
        <div
          className={`h-full rounded-full ${gradientClass} animate-score-fill`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-xs font-semibold text-accent-light w-8 text-right">
        {score}/{max}
      </span>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <span className="text-sm" title={`${rating}/5`}>
      {'★'.repeat(fullStars)}
      {hasHalf && '½'}
      {'☆'.repeat(emptyStars)}
    </span>
  );
}

export function DateSpotCard({ spot, index }: DateSpotCardProps) {
  const delayClass = `delay-${(index + 1) * 100}`;

  return (
    <div
      className={`glass rounded-2xl p-5 animate-fade-up ${delayClass}
                  border-l-4 border-l-primary
                  transition-all duration-300
                  hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(22,163,74,0.12)]`}
    >
      {/* Header: Rank + Name + Rating */}
      <div className="flex items-start gap-3 mb-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-full
                       bg-gradient-to-br from-primary to-primary-hover
                       text-white font-bold text-lg shrink-0">
          {spot.rank}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-text-primary truncate">{spot.name}</h3>
          <div className="flex items-center gap-2 text-text-secondary/60 text-sm">
            <StarRating rating={spot.rating} />
            <span className="text-accent-light font-semibold">{spot.priceLevel}</span>
            <span>&middot;</span>
            <span className="truncate">{spot.address}</span>
          </div>
        </div>
      </div>

      {/* Hours */}
      <p className="text-xs text-text-secondary/50 mb-3">
        🕐 {spot.hours}
      </p>

      {/* Score bars */}
      <div className="space-y-1.5 mb-4">
        <ScoreBar label="Date Score" score={spot.dateScore} variant="date" />
        <ScoreBar label="Vibe Match" score={spot.vibeMatch} variant="vibe" />
      </div>

      {/* AI Insight */}
      <p className="text-sm text-text-primary/90 leading-relaxed mb-3">
        {spot.whyGreatForDate}
      </p>

      {/* Badges row */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10
                         border border-primary/20 px-3 py-1 text-xs font-medium text-accent-light">
          ✨ {spot.bestFor}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-surface
                         border border-border px-3 py-1 text-xs text-text-secondary">
          💡 {spot.proTip}
        </span>
      </div>

      {/* Nearby activities */}
      {spot.nearbyActivities.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-text-secondary/50 uppercase tracking-wider">
            Nearby
          </p>
          <div className="flex flex-wrap gap-1.5">
            {spot.nearbyActivities.map((activity, i) => (
              <NearbyBadge key={i} activity={activity} />
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      {(spot.websiteUrl || spot.googleMapsUrl) && (
        <div className="flex gap-3 mt-4 pt-3 border-t border-border">
          {spot.websiteUrl && (
            <a
              href={spot.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:text-primary-hover transition-colors duration-300"
            >
              🌐 Website
            </a>
          )}
          {spot.googleMapsUrl && (
            <a
              href={spot.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:text-primary-hover transition-colors duration-300"
            >
              🗺️ Google Maps
            </a>
          )}
        </div>
      )}
    </div>
  );
}
