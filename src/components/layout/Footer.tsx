export function Footer() {
  return (
    <footer className="border-t border-border py-6 mt-auto">
      <div className="mx-auto max-w-4xl px-4 text-center text-sm text-text-secondary/50">
        <p>
          Built by{' '}
          <a
            href="https://kishxi.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary-hover transition-colors duration-300"
          >
            Kishxi
          </a>
          {' '}&middot; Powered by Claude AI &middot; Places by Google
        </p>
      </div>
    </footer>
  );
}
