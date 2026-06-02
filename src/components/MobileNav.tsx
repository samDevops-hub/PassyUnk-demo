import Link from "next/link";

const items = [
  { href: "https://passyunkavenue.com/", label: "Book", external: true },
  { href: "/locations", label: "Locations", external: false },
  { href: "https://passyunkavenue.com/", label: "Menu", external: true },
];

export function MobileNav() {
  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 border-t border-white/10 bg-brand-charcoal/95 backdrop-blur-lg md:hidden"
      aria-label="Primary mobile"
    >
      <ul className="grid grid-cols-3 divide-x divide-white/10">
        {items.map((item) => {
          const className =
            "flex min-h-[56px] flex-col items-center justify-center text-xs font-bold uppercase tracking-wider text-brand-cream active:bg-white/5";
          const bookClass =
            item.label === "Book"
              ? "text-brand-neon"
              : "";

          return (
            <li key={item.label}>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${className} ${bookClass}`}
                >
                  {item.label}
                </a>
              ) : (
                <Link href={item.href} className={className}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
