import { useState, useEffect } from 'react';

const loadingMessages = [
  'Scouting the neighborhood...',
  'Checking the ambiance...',
  'Reading the reviews...',
  'Asking the AI concierge...',
  'Rating the vibes...',
  'Finding hidden gems...',
];

export function LoadingSkeleton() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <p className="text-center text-primary font-medium animate-pulse">
        {loadingMessages[messageIndex]}
      </p>

      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="glass rounded-2xl p-5 space-y-3"
          style={{ animationDelay: `${i * 150}ms` }}
        >
          {/* Title row */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full animate-shimmer" />
            <div className="flex-1 space-y-2">
              <div className="h-5 w-2/3 rounded-lg animate-shimmer" />
              <div className="h-3 w-1/2 rounded-lg animate-shimmer" />
            </div>
          </div>
          {/* Score bars */}
          <div className="flex gap-4">
            <div className="h-3 w-24 rounded-full animate-shimmer" />
            <div className="h-3 w-20 rounded-full animate-shimmer" />
          </div>
          {/* Description */}
          <div className="space-y-2">
            <div className="h-3 w-full rounded-lg animate-shimmer" />
            <div className="h-3 w-4/5 rounded-lg animate-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}
