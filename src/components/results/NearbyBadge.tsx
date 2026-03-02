import type { NearbyActivity } from '../../types/index.ts';

const typeEmojis: Record<string, string> = {
  dessert: '🍰',
  walk: '🚶',
  bar: '🍸',
  entertainment: '🎭',
  cafe: '☕',
  park: '🌳',
  shopping: '🛍️',
  museum: '🏛️',
};

interface NearbyBadgeProps {
  activity: NearbyActivity;
}

export function NearbyBadge({ activity }: NearbyBadgeProps) {
  const emoji = typeEmojis[activity.type.toLowerCase()] || '📍';

  return (
    <div
      className="inline-flex items-center gap-1.5 rounded-full bg-accent-pale
                 border border-primary-muted/40 px-3 py-1 text-xs text-accent-light
                 transition-all duration-300 hover:bg-primary-muted/50"
      title={activity.description}
    >
      <span>{emoji}</span>
      <span>{activity.name}</span>
    </div>
  );
}
