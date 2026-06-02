type PageHeroProps = {
  label: string;
  title: string;
  description?: string;
};

export function PageHero({ label, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-brand-charcoal py-14 sm:py-18">
      <div className="hero-grid-bg absolute inset-0 opacity-40" aria-hidden />
      <div className="site-container relative">
        <p className="section-label">{label}</p>
        <h1 className="mt-2 font-display text-5xl text-white sm:text-6xl">{title}</h1>
        {description && (
          <p className="mt-3 max-w-xl text-lg text-brand-cream/75">{description}</p>
        )}
      </div>
    </section>
  );
}
