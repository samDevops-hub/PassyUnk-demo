import { events } from "@/data/venues";

export function EventsStrip() {
  return (
    <section id="events" className="scroll-mt-24 py-14 sm:py-20">
      <div className="site-container">
        <p className="section-label">Step two</p>
        <h2 className="mt-2 font-display text-4xl text-white sm:text-5xl">
          WHAT&apos;S ON
        </h2>
        <p className="mt-2 text-sm text-brand-cream/55">
          Homepage = next 3 highlights · Full calendar on live site
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {events.map((event, i) => (
            <article
              key={event.title}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-brand-charcoal p-6"
            >
              <span className="font-display text-5xl text-white/10">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-semibold text-lg">{event.title}</h3>
              <p className="mt-1 text-sm text-brand-cream/60">{event.venue}</p>
              <p className="mt-4 text-sm font-medium text-brand-gold">{event.date}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
