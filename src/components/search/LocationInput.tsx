interface LocationInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function LocationInput({ value, onChange }: LocationInputProps) {
  return (
    <div className="space-y-2">
      <label htmlFor="location" className="block text-sm font-medium text-text-secondary">
        Where's the date?
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary/60">
          📍
        </span>
        <input
          id="location"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Austin, TX"
          className="w-full rounded-xl bg-surface border border-border pl-10 pr-4 py-3
                     text-text-primary placeholder:text-text-secondary/40
                     focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50
                     transition-all duration-300"
        />
      </div>
    </div>
  );
}
