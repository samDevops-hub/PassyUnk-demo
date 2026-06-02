export function Footer() {
  return (
    <footer className="bg-brand-charcoal px-4 py-12">
      <div className="site-container flex flex-col items-center gap-4 text-center text-sm text-brand-cream/50">
        <p className="font-display text-2xl text-brand-cream/90">PASSYUNK AVENUE</p>
        <p>
          Concept demo · Live site:{" "}
          <a
            href="https://passyunkavenue.com/"
            className="text-brand-neon hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            passyunkavenue.com
          </a>
        </p>
        <p className="max-w-sm text-xs leading-relaxed">
          Placeholder content for pitch only. Replace with approved branding before
          launch.
        </p>
      </div>
    </footer>
  );
}
