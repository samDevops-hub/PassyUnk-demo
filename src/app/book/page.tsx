import { Footer } from "@/components/Footer";
import { MapEmbed } from "@/components/MapEmbed";
import { PageHero } from "@/components/PageHero";
import { ReservationForm } from "@/components/ReservationForm";
import { venues } from "@/data/venues";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Book a table — Passyunk concept",
  description: "Table reservation form with validation.",
};

export default function BookPage() {
  const featured = venues[0];

  return (
    <>
      <PageHero
        label="Reservations"
        title="BOOK A TABLE"
        description="Pick your jawn, date, and party size — we’ll confirm by email on the live site."
      />
      <section className="site-container py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-white/10 bg-brand-charcoal p-6 sm:p-8">
              <Suspense
                fallback={
                  <p className="py-12 text-center text-brand-cream/50">Loading form…</p>
                }
              >
                <ReservationForm />
              </Suspense>
            </div>
          </div>
          <aside className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-brand-charcoal p-6">
              <h2 className="font-display text-2xl text-white">GOOD TO KNOW</h2>
              <ul className="mt-4 space-y-3 text-sm text-brand-cream/75">
                <li>Walk-ins welcome at all locations</li>
                <li>Brunch Sat–Sun at Kensington & Battersea</li>
                <li>Groups of 8+ — mention in special requests</li>
                <li>Games & sports bookings — ask on arrival</li>
              </ul>
            </div>
            <MapEmbed
              mapQuery={featured.mapQuery}
              title={featured.area}
            />
            <p className="text-xs text-brand-cream/45">
              Map shows sample location · Each venue page includes its own map.
            </p>
          </aside>
        </div>
      </section>
      <Footer />
    </>
  );
}
