import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { getVenueBySlug, venues } from "@/data/venues";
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

  return (
    <>
      <section className="px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/locations"
            className="text-sm text-brand-cream/60 hover:text-white"
          >
            ← All locations
          </Link>
          {venue.badge && (
            <span className="mt-4 inline-block rounded-full bg-brand-neon px-3 py-1 text-xs font-bold uppercase text-white">
              {venue.badge}
            </span>
          )}
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">{venue.name}</h1>
          <p className="mt-2 text-xl text-brand-neon">{venue.tagline}</p>
          <p className="mt-6 text-lg leading-relaxed text-brand-cream/90">
            {venue.summary}
          </p>
          <p className="mt-4 text-sm text-brand-cream/60">
            On a production site, this page would hold the full story, press quotes,
            gallery, hours, and map — without repeating it on the homepage.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {venue.highlights.map((h) => (
              <li
                key={h}
                className="rounded-full bg-white/10 px-3 py-1.5 text-sm"
              >
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={venue.bookUrl} external>
              Book this location
            </Button>
            <Button href={venue.menuUrl} variant="secondary" external>
              View menu
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
