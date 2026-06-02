"use client";

import { useMemo, useState } from "react";
import {
  menuCategories,
  menuItems,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu";

function formatPrice(price: number) {
  return `£${price.toFixed(2)}`;
}

function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-brand-charcoal p-5 transition hover:border-brand-red/40 hover:shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-brand-cream">{item.name}</h3>
            {item.popular && (
              <span className="rounded-md bg-brand-gold/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-gold">
                Popular
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-brand-cream/65">
            {item.description}
          </p>
          {item.tags && item.tags.length > 0 && (
            <ul className="mt-2 flex gap-1.5">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded border border-white/15 px-1.5 py-0.5 text-[10px] font-medium text-brand-cream/50"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="shrink-0 font-display text-2xl text-brand-neon">
          {formatPrice(item.price)}
        </p>
      </div>
    </article>
  );
}

export function InteractiveMenu() {
  const [active, setActive] = useState<MenuCategoryId>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    let items = menuItems;
    if (active !== "all") {
      items = items.filter((i) => i.category === active);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      );
    }
    return items;
  }, [active, query]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <label htmlFor="menu-search" className="sr-only">
          Search menu
        </label>
        <input
          id="menu-search"
          type="search"
          placeholder="Search dishes…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-2xl border border-white/15 bg-brand-charcoal px-4 py-3.5 pl-11 text-brand-cream placeholder:text-brand-cream/40 outline-none ring-brand-red/50 focus:border-brand-red focus:ring-2"
        />
        <span
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-cream/40"
          aria-hidden
        >
          ⌕
        </span>
      </div>

      <div
        className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar"
        role="tablist"
        aria-label="Menu categories"
      >
        {menuCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={active === cat.id}
            onClick={() => setActive(cat.id)}
            className={`
              shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition
              ${
                active === cat.id
                  ? "bg-brand-red text-white shadow-md"
                  : "border border-white/15 text-brand-cream/80 hover:bg-white/5"
              }
            `}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <p className="text-sm text-brand-cream/50">
        {filtered.length} item{filtered.length !== 1 ? "s" : ""}
        {query ? ` matching “${query}”` : ""}
      </p>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-white/15 py-12 text-center text-brand-cream/50">
          No dishes found. Try another category or search term.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {filtered.map((item) => (
            <li key={item.id}>
              <MenuItemCard item={item} />
            </li>
          ))}
        </ul>
      )}

      <p className="text-center text-xs text-brand-cream/40">
        Sample menu for portfolio demo · Prices and items are illustrative
      </p>
    </div>
  );
}
