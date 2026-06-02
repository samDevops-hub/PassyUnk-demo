import Link from "next/link";

const features = [
  { label: "Interactive menu", href: "/menu", icon: "📋" },
  { label: "Reservations", href: "/book", icon: "📅" },
  { label: "Google Maps", href: "/locations", icon: "📍" },
  { label: "Mobile-first", href: "/#locations", icon: "📱" },
];

export function PortfolioStrip() {
  return (
    <section className="border-b border-white/10 bg-brand-ink py-6">
      <div className="site-container">
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-widest text-brand-cream/45">
          Portfolio features in this demo
        </p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {features.map((f) => (
            <li key={f.href}>
              <Link
                href={f.href}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-semibold text-brand-cream/90 transition hover:border-brand-red/40 hover:bg-white/10"
              >
                <span aria-hidden>{f.icon}</span>
                {f.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
