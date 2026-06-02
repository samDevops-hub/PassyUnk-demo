import { Footer } from "@/components/Footer";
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
      <section className="site-container space-y-5 pb-16">
        {venues.map((venue) => (
          <VenueCard key={venue.slug} venue={venue} variant="list" />
        ))}
      </section>
      <Footer />
    </>
  );
}
