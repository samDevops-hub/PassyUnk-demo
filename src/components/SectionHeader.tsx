type SectionHeaderProps = {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";
  const descClass = light ? "text-brand-ink/70" : "text-brand-cream/65";
  const titleClass = light ? "text-brand-ink" : "text-brand-cream";

  return (
    <header className={`max-w-2xl ${alignClass}`}>
      <p className="section-label">{label}</p>
      <h2
        className={`mt-2 font-display text-4xl leading-none tracking-tight sm:text-5xl ${titleClass}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3 text-base leading-relaxed ${descClass}`}>{description}</p>
      )}
    </header>
  );
}
