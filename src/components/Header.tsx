import Link from "next/link";

const links = [
  { href: "/locations", label: "Locations" },
  { href: "/#eat-play-watch", label: "Experience" },
  { href: "/#events", label: "Events" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-brand-ink/90 backdrop-blur-md">
      <div className="site-container flex items-center justify-between gap-4 py-3.5">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-wide text-white group-hover:text-brand-cream transition">
            PASSYUNK
          </span>
          <span className="hidden rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-brand-cream/60 sm:inline">
            Concept
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-cream/75">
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
          className="rounded-full bg-brand-red px-4 py-2 text-sm font-bold text-white shadow-md transition hover:bg-brand-red-dark hover:shadow-lg"
        >
          Book
        </a>
      </div>
    </header>
  );
}
