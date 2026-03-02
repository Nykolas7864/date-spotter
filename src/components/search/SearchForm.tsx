import { useState } from 'react';
import type { BudgetLevel, DateSearchRequest } from '../../types/index.ts';
import { allVibes } from '../../data/vibes.ts';
import { LocationInput } from './LocationInput.tsx';
import { VibeSelector } from './VibeSelector.tsx';
import { BudgetPicker } from './BudgetPicker.tsx';

interface SearchFormProps {
  onSearch: (request: DateSearchRequest) => void;
  isLoading: boolean;
}

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [location, setLocation] = useState('');
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);
  const [customVibe, setCustomVibe] = useState('');
  const [isCustomActive, setIsCustomActive] = useState(false);
  const [budgets, setBudgets] = useState<BudgetLevel[]>(['$$']);
  const [dayTime, setDayTime] = useState('');

  const toggleVibe = (vibeId: string) => {
    setSelectedVibes((prev) =>
      prev.includes(vibeId) ? prev.filter((v) => v !== vibeId) : [...prev, vibeId]
    );
  };

  const getVibeText = (): string => {
    const presetTexts = selectedVibes
      .map((id) => {
        const found = allVibes.find((v) => v.id === id);
        return found ? `${found.label} — ${found.description}` : '';
      })
      .filter(Boolean);

    const parts = [...presetTexts];
    if (isCustomActive && customVibe.trim()) {
      parts.push(customVibe.trim());
    }
    return parts.join('; ');
  };

  const canSubmit = location.trim() && getVibeText().trim() && !isLoading;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    onSearch({
      location: location.trim(),
      vibe: getVibeText().trim(),
      budgets,
      dayTime: dayTime.trim() || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-5">
      <LocationInput value={location} onChange={setLocation} />
      <VibeSelector
        selected={selectedVibes}
        customVibe={customVibe}
        onToggle={toggleVibe}
        onCustomChange={setCustomVibe}
        isCustomActive={isCustomActive}
        onToggleCustom={() => setIsCustomActive((prev) => !prev)}
      />
      <BudgetPicker value={budgets} onChange={setBudgets} />

      {/* Optional day/time */}
      <div className="space-y-2">
        <label htmlFor="daytime" className="block text-sm font-medium text-text-secondary">
          When? <span className="text-text-muted">(optional)</span>
        </label>
        <input
          id="daytime"
          type="text"
          value={dayTime}
          onChange={(e) => setDayTime(e.target.value)}
          placeholder="Friday evening, Saturday afternoon..."
          className="w-full rounded-xl bg-bg border border-border px-4 py-3
                     text-text-primary placeholder:text-text-muted
                     focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50
                     transition-all duration-300"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!canSubmit}
        className={`w-full rounded-xl py-3.5 font-semibold text-base
                   transition-all duration-300 cursor-pointer
                   ${canSubmit
                     ? 'bg-primary text-white hover:bg-primary-hover shadow-[0_0_16px_rgba(22,163,74,0.2)] hover:shadow-[0_0_24px_rgba(22,163,74,0.3)]'
                     : 'bg-primary-muted text-text-muted cursor-not-allowed'
                   }`}
      >
        {isLoading ? 'Scouting spots...' : 'Find Date Spots'}
      </button>
    </form>
  );
}
