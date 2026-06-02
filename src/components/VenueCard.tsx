import Link from "next/link";
import type { Venue } from "@/data/venues";
import { venueAccentStyles } from "@/data/venues";

type VenueCardProps = {
  venue: Venue;
  variant?: "scroll" | "grid" | "list";
};

export function VenueCard({ venue, variant = "scroll" }: VenueCardProps) {
  const accent = venueAccentStyles[venue.accent];
  const isScroll = variant === "scroll";
  const isList = variant === "list";

  return (
    <article
      className={`
        group flex flex-col overflow-hidden rounded-2xl bg-brand-charcoal shadow-card
        transition duration-300 hover:shadow-lift hover:-translate-y-0.5
        ${isScroll ? "snap-card w-[min(88vw,320px)] shrink-0 sm:w-[300px]" : ""}
        ${isList ? "sm:flex-row sm:items-stretch" : ""}
      `}
    >
      <div
        className={`
          relative overflow-hidden bg-gradient-to-br ${accent.gradient}
          ${isList ? "sm:w-48 sm:shrink-0" : ""}
          ${isScroll ? "h-44" : "h-40 sm:h-44"}
        `}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          {venue.badge && (
            <span className="mb-2 w-fit rounded-md bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-ink">
              {venue.badge}
            </span>
          )}
          <h3 className="font-display text-3xl leading-none text-white">
            {venue.area}
          </h3>
          <p className="mt-1 text-sm font-medium text-white/85">{venue.tagline}</p>
        </div>
      </div>

      <div
        className={`flex flex-1 flex-col gap-4 border border-t-0 border-white/8 p-5 ${isList ? "sm:justify-center" : ""}`}
      >
        <p className="text-sm leading-relaxed text-brand-cream/85 line-clamp-2">
          {venue.summary}
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {venue.highlights.slice(0, 3).map((h) => (
            <li
              key={h}
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${accent.chip}`}
            >
              {h}
            </li>
          ))}
        </ul>
        <div className={`mt-auto grid gap-2 ${isList ? "sm:grid-cols-3 sm:max-w-md" : "grid-cols-3"}`}>
          <a
            href={venue.bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center rounded-xl bg-brand-red text-xs font-bold uppercase tracking-wide text-white transition hover:bg-brand-red-dark"
          >
            Book
          </a>
          <a
            href={venue.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 text-xs font-semibold transition hover:bg-white/5"
          >
            Menu
          </a>
          <Link
            href={`/locations/${venue.slug}`}
            className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 text-xs font-semibold transition hover:bg-white/5"
          >
            Info
          </Link>
        </div>
      </div>
    </article>
  );
}
