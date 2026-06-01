import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { VenueCard } from "@/components/VenueCard";
import { events, pillars, venues } from "@/data/venues";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 py-14 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-red/30 via-transparent to-transparent"
          aria-hidden
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-neon">
            Philadelphia in London
          </p>
          <h1 className="mt-3 font-display text-5xl leading-none sm:text-7xl">
            PHILLY IN LONDON
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-lg text-brand-cream/85">
            Five locations · Cheesesteaks · Sports on big screens · Games &
            batting cages
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/locations">Choose a location</Button>
            <Button
              href="https://passyunkavenue.com/"
              variant="secondary"
              external
            >
              Book a table
            </Button>
          </div>
          <p className="mt-6 text-sm text-brand-cream/50">
            <a
              href="https://passyunkavenue.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              Watch intro video
            </a>{" "}
            on the live site
          </p>
        </div>
      </section>

      <section id="locations" className="px-4 py-12 scroll-mt-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-4xl">PICK A JAWN</h2>
              <p className="text-brand-cream/70">
                Book, menu, or learn more — in two taps on mobile.
              </p>
            </div>
            <Button href="/locations" variant="secondary" className="shrink-0">
              View all locations
            </Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {venues.map((venue) => (
              <VenueCard key={venue.slug} venue={venue} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="eat-play-watch"
        className="border-y border-white/10 bg-white/[0.03] px-4 py-12 scroll-mt-20"
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-4xl text-center mb-8">EAT · PLAY · WATCH</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <a
                key={pillar.id}
                href={pillar.href}
                className="rounded-2xl border border-white/10 p-6 text-center transition-colors hover:border-brand-red/50 hover:bg-white/5"
              >
                <h3 className="font-display text-3xl text-brand-neon">{pillar.title}</h3>
                <p className="mt-2 text-sm text-brand-cream/80">{pillar.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="events" className="px-4 py-12 scroll-mt-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-4xl mb-2">WHAT&apos;S ON</h2>
          <p className="mb-6 text-brand-cream/70 text-sm">
            Homepage shows highlights only — full calendar on the live site.
          </p>
          <ul className="space-y-3">
            {events.map((event) => (
              <li
                key={event.title}
                className="flex flex-col gap-1 rounded-xl border border-white/10 bg-white/5 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold">{event.title}</p>
                  <p className="text-sm text-brand-cream/60">{event.venue}</p>
                </div>
                <p className="text-sm text-brand-neon">{event.date}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-5xl rounded-2xl border border-brand-red/40 bg-brand-red/10 px-6 py-8 text-center">
          <p className="font-display text-2xl sm:text-3xl">
            #1 AMERICAN EXPERIENCE IN LONDON
          </p>
          <p className="mt-2 text-sm text-brand-cream/75 max-w-md mx-auto">
            Social proof stays visible — without five screens of venue essays above
            the fold.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
