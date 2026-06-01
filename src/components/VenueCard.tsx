import Link from "next/link";
import type { Venue } from "@/data/venues";

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <div className="relative h-36 bg-gradient-to-br from-brand-red-dark to-brand-ink sm:h-40">
        <div className="absolute inset-0 flex items-end p-4">
          <div>
            {venue.badge && (
              <span className="mb-2 inline-block rounded-full bg-brand-neon px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
                {venue.badge}
              </span>
            )}
            <h3 className="font-display text-2xl leading-tight text-white">
              {venue.area}
            </h3>
            <p className="text-sm text-brand-cream/80">{venue.tagline}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-4">
        <p className="text-sm leading-relaxed text-brand-cream/90">{venue.summary}</p>
        <ul className="flex flex-wrap gap-2">
          {venue.highlights.map((h) => (
            <li
              key={h}
              className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-brand-cream/80"
            >
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto grid grid-cols-3 gap-2">
          <a
            href={venue.bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center rounded-lg bg-brand-red text-center text-xs font-semibold text-white hover:bg-brand-red-dark"
          >
            Book
          </a>
          <a
            href={venue.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center rounded-lg border border-white/20 text-center text-xs font-semibold hover:bg-white/5"
          >
            Menu
          </a>
          <Link
            href={`/locations/${venue.slug}`}
            className="flex min-h-[44px] items-center justify-center rounded-lg border border-white/20 text-center text-xs font-semibold hover:bg-white/5"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
