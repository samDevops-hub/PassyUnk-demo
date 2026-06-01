import Link from "next/link";

const links = [
  { href: "/locations", label: "Locations" },
  { href: "#eat-play-watch", label: "Experience" },
  { href: "#events", label: "What's on" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="font-display text-2xl tracking-wide text-brand-cream">
          PASSYUNK
          <span className="block text-[10px] font-sans font-normal tracking-[0.2em] text-brand-neon">
            CONCEPT
          </span>
        </Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-brand-cream/80">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a
          href="https://passyunkavenue.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex rounded-full bg-brand-red px-4 py-2 text-sm font-semibold text-white hover:bg-brand-red-dark transition-colors"
        >
          Book a table
        </a>
      </div>
    </header>
  );
}
