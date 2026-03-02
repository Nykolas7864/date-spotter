import { moodVibes, activityVibes } from '../../data/vibes.ts';
import type { VibeOption } from '../../types/index.ts';

interface VibeSelectorProps {
  selected: string[];
  customVibe: string;
  onToggle: (vibeId: string) => void;
  onCustomChange: (value: string) => void;
  isCustomActive: boolean;
  onToggleCustom: () => void;
}

function VibeChip({ vibe, isActive, onToggle }: { vibe: VibeOption; isActive: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      title={vibe.description}
      className={`rounded-full px-3.5 py-1.5 text-sm font-medium
                 transition-all duration-300 cursor-pointer
                 ${isActive
                   ? 'bg-primary/15 border border-primary text-primary shadow-[0_0_10px_rgba(22,163,74,0.12)]'
                   : 'bg-bg border border-border text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                 }`}
    >
      {vibe.emoji} {vibe.label}
    </button>
  );
}

export function VibeSelector({ selected, customVibe, onToggle, onCustomChange, isCustomActive, onToggleCustom }: VibeSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-text-secondary">
        What's the vibe? <span className="text-text-muted font-normal">(pick any combo)</span>
      </label>

      {/* Mood vibes */}
      <div className="space-y-1.5">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Mood</p>
        <div className="flex flex-wrap gap-2">
          {moodVibes.map((vibe) => (
            <VibeChip
              key={vibe.id}
              vibe={vibe}
              isActive={selected.includes(vibe.id)}
              onToggle={() => onToggle(vibe.id)}
            />
          ))}
        </div>
      </div>

      {/* Activity vibes */}
      <div className="space-y-1.5">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Activity</p>
        <div className="flex flex-wrap gap-2">
          {activityVibes.map((vibe) => (
            <VibeChip
              key={vibe.id}
              vibe={vibe}
              isActive={selected.includes(vibe.id)}
              onToggle={() => onToggle(vibe.id)}
            />
          ))}
        </div>
      </div>

      {/* Custom option */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onToggleCustom}
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium
                     transition-all duration-300 cursor-pointer
                     ${isCustomActive
                       ? 'bg-primary/15 border border-primary text-primary'
                       : 'bg-bg border border-border text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                     }`}
        >
          ✏️ Custom
        </button>
      </div>

      {isCustomActive && (
        <input
          type="text"
          value={customVibe}
          onChange={(e) => onCustomChange(e.target.value)}
          placeholder="Describe your ideal vibe..."
          className="w-full rounded-xl bg-bg border border-border px-4 py-3
                     text-text-primary placeholder:text-text-muted
                     focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50
                     transition-all duration-300"
          autoFocus
        />
      )}
    </div>
  );
}
