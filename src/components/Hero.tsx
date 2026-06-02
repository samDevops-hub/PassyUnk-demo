import Link from "next/link";
import { venues } from "@/data/venues";
import { Button } from "./Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-charcoal">
      <div className="hero-grid-bg absolute inset-0 opacity-60" aria-hidden />
      <div
        className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand-red/20 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -left-12 bottom-0 h-64 w-64 rounded-full bg-brand-neon/10 blur-3xl"
        aria-hidden
      />

      <div className="site-container relative grid min-h-[calc(100dvh-7rem)] gap-10 py-10 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-16">
        <div className="flex flex-col justify-center">
          <p className="section-label">London · 5 locations</p>
          <h1 className="mt-3 font-display text-[clamp(2.75rem,10vw,4.5rem)] leading-[0.95] text-white">
            PHILLY DIVE BAR
            <span className="block text-brand-neon">ENERGY</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-brand-cream/80">
            Cheesesteaks, cold brews, big-screen sports, and games — without
            scrolling through five essays to book a table.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/locations">Find your location</Button>
            <Button href="/book" variant="secondary">
              Book a table
            </Button>
            <Button href="/menu" variant="secondary" className="sm:ml-0">
              View menu
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {venues.map((v) => (
              <Link
                key={v.slug}
                href={`/locations/${v.slug}`}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-brand-cream/90 transition hover:border-brand-red/50 hover:bg-white/10"
              >
                {v.area}
                {v.badge ? (
                  <span className="ml-1.5 text-brand-neon">· {v.badge}</span>
                ) : null}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative mx-auto aspect-[4/5] max-w-md">
            <div className="absolute inset-4 rotate-3 rounded-3xl bg-gradient-to-br from-brand-red to-brand-red-dark shadow-lift" />
            <div className="absolute inset-0 -rotate-2 rounded-3xl border border-white/10 bg-brand-ink/90 p-8 shadow-card backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                Tonight at Passyunk
              </p>
              <p className="mt-4 font-display text-4xl leading-tight">
                GAME ON.
                <span className="block text-2xl text-brand-cream/70">
                  Wings · Beer · Baseball
                </span>
              </p>
              <ul className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm text-brand-cream/75">
                <li className="flex justify-between">
                  <span>Pick a location</span>
                  <span className="text-brand-neon">→ 2 taps</span>
                </li>
                <li className="flex justify-between">
                  <span>Book a table</span>
                  <span className="text-brand-neon">→ Sticky bar</span>
                </li>
                <li className="flex justify-between">
                  <span>Full venue story</span>
                  <span className="text-brand-neon">→ Detail page</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
