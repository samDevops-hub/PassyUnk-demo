import Link from "next/link";
import { venues } from "@/data/venues";
import { VenueCard } from "./VenueCard";

export function LocationScroller() {
  return (
    <section id="locations" className="scroll-mt-24 bg-brand-ink py-14 sm:py-20">
      <div className="site-container mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-label">Step one</p>
          <h2 className="mt-2 font-display text-4xl text-white sm:text-5xl">
            PICK A JAWN
          </h2>
          <p className="mt-2 max-w-md text-brand-cream/65">
            Swipe on mobile · Book or menu in one tap
          </p>
        </div>
        <Link
          href="/locations"
          className="text-sm font-semibold text-brand-neon underline-offset-4 hover:underline"
        >
          See all locations →
        </Link>
      </div>

      <div className="site-container lg:hidden">
        <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 snap-x-mandatory hide-scrollbar">
          {venues.map((venue) => (
            <VenueCard key={venue.slug} venue={venue} variant="scroll" />
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-brand-cream/40">
          ← Swipe for more locations →
        </p>
      </div>

      <div className="site-container hidden lg:grid lg:grid-cols-3 lg:gap-5">
        {venues.slice(0, 3).map((venue) => (
          <VenueCard key={venue.slug} venue={venue} variant="grid" />
        ))}
      </div>
      <div className="site-container mt-5 hidden lg:grid lg:grid-cols-2 lg:gap-5">
        {venues.slice(3).map((venue) => (
          <VenueCard key={venue.slug} venue={venue} variant="grid" />
        ))}
      </div>
    </section>
  );
}
