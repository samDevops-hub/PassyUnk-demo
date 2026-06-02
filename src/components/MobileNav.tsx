"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/book", label: "Book" },
  { href: "/menu", label: "Menu" },
  { href: "/locations", label: "Places" },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 border-t border-white/10 bg-brand-charcoal/95 backdrop-blur-lg md:hidden"
      aria-label="Primary mobile"
    >
      <ul className="grid grid-cols-3 divide-x divide-white/10">
        {items.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`
                  flex min-h-[56px] flex-col items-center justify-center text-xs font-bold uppercase tracking-wider transition
                  ${active ? "text-brand-neon bg-white/5" : "text-brand-cream active:bg-white/5"}
                `}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
