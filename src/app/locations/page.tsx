import { Footer } from "@/components/Footer";
import { MapEmbed } from "@/components/MapEmbed";
import { SectionHeader } from "@/components/SectionHeader";
import { VenueCard } from "@/components/VenueCard";
import { venues } from "@/data/venues";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Locations — Passyunk concept",
};

export default function LocationsPage() {
  return (
    <>
      <section className="bg-brand-charcoal py-14 sm:py-20">
        <div className="site-container">
          <SectionHeader
            label="All jawns"
            title="FIVE LOCATIONS"
            description="When you're here, you're one of us. Pick a spot, book, and enjoy."
          />
        </div>
      </section>
      <section className="site-container space-y-5 pb-12">
        {venues.map((venue) => (
          <VenueCard key={venue.slug} venue={venue} variant="list" />
        ))}
      </section>

      <section className="bg-brand-cream py-14 text-brand-ink sm:py-20">
        <div className="site-container">
          <p className="section-label text-brand-red">Directions</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl">FIND US ON THE MAP</h2>
          <p className="mt-2 max-w-lg text-brand-ink/70">
            Google Maps embedded at every venue — tap through for directions on mobile.
          </p>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {venues.map((venue) => (
              <div key={venue.slug}>
                <h3 className="font-display text-2xl">{venue.area}</h3>
                <p className="text-sm text-brand-ink/60">
                  {venue.address}, {venue.postcode}
                </p>
                <MapEmbed
                  mapQuery={venue.mapQuery}
                  title={venue.area}
                  className="mt-4"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
