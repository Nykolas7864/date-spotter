export function Header() {
  return (
    <header className="glass sticky top-0 z-50 border-b border-border">
      <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📍</span>
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-accent-light">Date</span>
            <span className="text-text-primary"> Spotter</span>
          </h1>
        </div>
        <p className="hidden sm:block text-sm text-text-secondary/60">
          AI-powered date spot finder
        </p>
      </div>
    </header>
  );
}
