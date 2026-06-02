import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { MapEmbed } from "@/components/MapEmbed";
import { getVenueBySlug, venueAccentStyles, venues } from "@/data/venues";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return venues.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const venue = getVenueBySlug(slug);
  if (!venue) return { title: "Location not found" };
  return { title: `${venue.area} — Passyunk concept` };
}

export default async function VenueDetailPage({ params }: Props) {
  const { slug } = await params;
  const venue = getVenueBySlug(slug);
  if (!venue) notFound();

  const accent = venueAccentStyles[venue.accent];

  return (
    <>
      <section
        className={`relative overflow-hidden bg-gradient-to-br ${accent.gradient} px-4 py-16 sm:py-24`}
      >
        <div className="site-container relative">
          <Link
            href="/locations"
            className="text-sm font-medium text-white/70 hover:text-white"
          >
            ← All locations
          </Link>
          {venue.badge && (
            <span className="mt-6 inline-block rounded-md bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-ink">
              {venue.badge}
            </span>
          )}
          <h1 className="mt-3 font-display text-5xl leading-none text-white sm:text-6xl">
            {venue.area}
          </h1>
          <p className="mt-2 text-xl font-medium text-white/90">{venue.tagline}</p>
          <p className="mt-1 text-sm text-white/60">{venue.name}</p>
        </div>
      </section>

      <section className="site-container -mt-8 relative z-10 pb-16">
        <div className="rounded-3xl border border-white/10 bg-brand-charcoal p-6 shadow-lift sm:p-10">
          <p className="text-lg leading-relaxed text-brand-cream/90">{venue.summary}</p>
          <p className="mt-4 text-sm text-brand-cream/50">
            Production pages add gallery, hours, map, and press quotes — kept off the
            homepage so mobile guests book faster.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {venue.highlights.map((h) => (
              <li
                key={h}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${accent.chip}`}
              >
                {h}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-brand-cream/70">
            {venue.address}, {venue.postcode}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/book?location=${venue.slug}`}>Book this location</Button>
            <Button href="/menu" variant="secondary">
              View menu
            </Button>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="mb-4 font-display text-2xl text-white">Find us</h2>
          <MapEmbed mapQuery={venue.mapQuery} title={venue.area} />
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-brand-neon hover:underline"
          >
            Open in Google Maps →
          </a>
        </div>
      </section>
      <Footer />
    </>
  );
}
