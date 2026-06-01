export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-4 text-center text-sm text-brand-cream/60">
        <p className="font-display text-xl text-brand-cream">PASSYUNK AVENUE</p>
        <p>
          Concept redesign demo · Original site:{" "}
          <a
            href="https://passyunkavenue.com/"
            className="text-brand-neon underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            passyunkavenue.com
          </a>
        </p>
        <p className="text-xs max-w-md mx-auto">
          Placeholder copy and links for pitch purposes only. Replace with approved
          assets and booking URLs before any production launch.
        </p>
      </div>
    </footer>
  );
}
