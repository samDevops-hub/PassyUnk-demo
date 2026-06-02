import Link from "next/link";
import { pillars } from "@/data/venues";

export function PillarBento() {
  const eat = pillars.find((p) => p.id === "eat")!;
  const play = pillars.find((p) => p.id === "play")!;
  const watch = pillars.find((p) => p.id === "watch")!;

  return (
    <section
      id="eat-play-watch"
      className="scroll-mt-24 bg-brand-cream py-14 text-brand-ink sm:py-20"
    >
      <div className="site-container">
        <p className="section-label text-brand-red">The experience</p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl">EAT · PLAY · WATCH</h2>
        <p className="mt-2 max-w-lg text-brand-ink/70">
          Three reasons people come — linked, not buried in long copy blocks.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <Link
            href={eat.href}
            className="group relative overflow-hidden rounded-3xl bg-brand-ink p-8 text-brand-cream sm:col-span-2 lg:row-span-2 lg:min-h-[320px]"
          >
            <span className="text-4xl" aria-hidden>
              {eat.icon}
            </span>
            <h3 className="mt-6 font-display text-5xl text-white">{eat.title}</h3>
            <p className="mt-3 max-w-xs text-brand-cream/75">{eat.description}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-neon group-hover:gap-3 transition-all">
              Explore menu <span aria-hidden>→</span>
            </span>
            <div
              className="pointer-events-none absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-brand-red/30 blur-2xl"
              aria-hidden
            />
          </Link>

          <Link
            href={play.href}
            className="group rounded-3xl border border-brand-ink/10 bg-white p-6 shadow-sm transition hover:shadow-md lg:col-span-2"
          >
            <span className="text-2xl">{play.icon}</span>
            <h3 className="mt-3 font-display text-3xl">{play.title}</h3>
            <p className="mt-2 text-sm text-brand-ink/70">{play.description}</p>
          </Link>

          <Link
            href={watch.href}
            className="group rounded-3xl border border-brand-ink/10 bg-white p-6 shadow-sm transition hover:shadow-md lg:col-span-2"
          >
            <span className="text-2xl">{watch.icon}</span>
            <h3 className="mt-3 font-display text-3xl">{watch.title}</h3>
            <p className="mt-2 text-sm text-brand-ink/70">{watch.description}</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
