import { getMapEmbedUrl } from "@/data/venues";

type MapEmbedProps = {
  mapQuery: string;
  title: string;
  className?: string;
};

export function MapEmbed({ mapQuery, title, className = "" }: MapEmbedProps) {
  const src = getMapEmbedUrl(mapQuery);

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-brand-charcoal shadow-card ${className}`}
    >
      <iframe
        title={`Map: ${title}`}
        src={src}
        className="h-full min-h-[240px] w-full border-0 sm:min-h-[280px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <p className="border-t border-white/10 px-4 py-2 text-center text-xs text-brand-cream/45">
        Google Maps · Concept demo
      </p>
    </div>
  );
}
