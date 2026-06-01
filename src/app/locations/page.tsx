import { Footer } from "@/components/Footer";
import { VenueCard } from "@/components/VenueCard";
import { venues } from "@/data/venues";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Locations — Passyunk concept",
};

export default function LocationsPage() {
  return (
    <>
      <section className="px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="font-display text-5xl sm:text-6xl">LOCATIONS</h1>
          <p className="mt-3 text-lg text-brand-cream/80">
            When you&apos;re here, you&apos;re one of us. Pick a jawn, book, and enjoy.
          </p>
        </div>
      </section>
      <section className="px-4 pb-12">
        <div className="mx-auto max-w-5xl grid gap-5 sm:grid-cols-2">
          {venues.map((venue) => (
            <VenueCard key={venue.slug} venue={venue} />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
