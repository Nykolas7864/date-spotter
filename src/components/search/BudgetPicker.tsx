import type { BudgetLevel } from '../../types/index.ts';

interface BudgetPickerProps {
  value: BudgetLevel[];
  onChange: (value: BudgetLevel[]) => void;
}

const budgetLevels: { value: BudgetLevel; label: string; description: string; range: string }[] = [
  { value: '$', label: '$', description: 'Budget-friendly', range: 'Under $15/person' },
  { value: '$$', label: '$$', description: 'Moderate', range: '$15\u201330/person' },
  { value: '$$$', label: '$$$', description: 'Upscale', range: '$30\u201360/person' },
  { value: '$$$$', label: '$$$$', description: 'Splurge', range: '$60+/person' },
];

export function BudgetPicker({ value, onChange }: BudgetPickerProps) {
  const toggle = (level: BudgetLevel) => {
    if (value.includes(level)) {
      // Don't allow deselecting the last one
      if (value.length > 1) {
        onChange(value.filter((v) => v !== level));
      }
    } else {
      onChange([...value, level]);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text-secondary">
        Budget <span className="text-text-muted font-normal">(select one or more)</span>
      </label>
      <div className="flex rounded-xl border border-border">
        {budgetLevels.map((level, i) => {
          const isActive = value.includes(level.value);
          const roundingClass = i === 0 ? 'rounded-l-xl' : i === budgetLevels.length - 1 ? 'rounded-r-xl' : '';
          return (
            <div key={level.value} className="relative flex-1 group">
              <button
                type="button"
                onClick={() => toggle(level.value)}
                className={`w-full py-3 text-sm font-semibold ${roundingClass}
                           transition-all duration-300 cursor-pointer
                           ${isActive
                             ? 'bg-primary text-white shadow-[0_0_12px_rgba(22,163,74,0.2)]'
                             : 'bg-surface text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                           }`}
              >
                {level.label}
              </button>
              {/* Hover tooltip */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2
                              px-3 py-1.5 rounded-lg bg-text-primary text-bg text-xs font-medium
                              whitespace-nowrap opacity-0 pointer-events-none
                              group-hover:opacity-100 transition-opacity duration-200
                              shadow-lg z-10">
                <span className="font-semibold">{level.description}</span>
                <br />
                <span className="text-bg/70">{level.range}</span>
                {/* Tooltip arrow */}
                <div className="absolute left-1/2 -translate-x-1/2 top-full
                                w-0 h-0 border-l-4 border-r-4 border-t-4
                                border-l-transparent border-r-transparent border-t-text-primary" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
