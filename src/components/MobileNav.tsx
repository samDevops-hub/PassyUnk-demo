import Link from "next/link";

const items = [
  { href: "https://passyunkavenue.com/", label: "Book", external: true },
  { href: "/locations", label: "Locations", external: false },
  { href: "https://passyunkavenue.com/", label: "Menu", external: true },
];

export function MobileNav() {
  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 border-t border-white/10 bg-brand-ink/98 backdrop-blur sm:hidden"
      aria-label="Primary mobile"
    >
      <ul className="grid grid-cols-3">
        {items.map((item) => (
          <li key={item.label}>
            {item.external ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-sm font-semibold text-brand-cream active:bg-white/5"
              >
                {item.label}
              </a>
            ) : (
              <Link
                href={item.href}
                className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-sm font-semibold text-brand-cream active:bg-white/5"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
