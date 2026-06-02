export type VenueAccent = "crimson" | "amber" | "violet" | "teal" | "orange";

export type Venue = {
  slug: string;
  name: string;
  area: string;
  tagline: string;
  badge?: string;
  summary: string;
  highlights: string[];
  address: string;
  postcode: string;
  mapQuery: string;
  bookUrl: string;
  menuUrl: string;
  accent: VenueAccent;
};

/** Google Maps embed (no API key) — concept demo only */
export function getMapEmbedUrl(mapQuery: string): string {
  const q = encodeURIComponent(mapQuery);
  return `https://maps.google.com/maps?q=${q}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export const venueAccentStyles: Record<
  VenueAccent,
  { gradient: string; chip: string }
> = {
  crimson: {
    gradient: "from-brand-red-dark via-brand-red to-rose-900",
    chip: "bg-brand-red/20 text-red-200",
  },
  amber: {
    gradient: "from-amber-800 via-amber-600 to-yellow-900",
    chip: "bg-amber-500/20 text-amber-100",
  },
  violet: {
    gradient: "from-violet-950 via-purple-800 to-indigo-950",
    chip: "bg-violet-500/20 text-violet-100",
  },
  teal: {
    gradient: "from-teal-950 via-cyan-800 to-slate-900",
    chip: "bg-cyan-500/20 text-cyan-100",
  },
  orange: {
    gradient: "from-orange-950 via-orange-700 to-red-950",
    chip: "bg-orange-500/20 text-orange-100",
  },
};

export const venues: Venue[] = [
  {
    slug: "kensington",
    name: "Kensington Church Street",
    area: "Kensington",
    tagline: "Philly on High Street",
    badge: "Now open",
    summary:
      "Neon, sports memorabilia, cheesesteaks and bar games in one of London's busiest districts.",
    highlights: ["Live sports", "Bar games", "Cheesesteaks & wings"],
    address: "Kensington Church Street",
    postcode: "London W8",
    mapQuery: "Passyunk Avenue Kensington Church Street London",
    bookUrl: "/book",
    menuUrl: "/menu",
    accent: "crimson",
  },
  {
    slug: "fitzrovia",
    name: "Cleveland Street",
    area: "Fitzrovia",
    tagline: "The O.G.",
    summary:
      "Jay Rayner-approved cheesesteaks and a backstreet dive-bar atmosphere in the heart of Fitzrovia.",
    highlights: ["Philly-Italian menu", "Baseball on screen", "Neon dive-bar vibe"],
    address: "124 Cleveland Street",
    postcode: "London W1T 6QR",
    mapQuery: "Passyunk Avenue 124 Cleveland Street London",
    bookUrl: "/book",
    menuUrl: "/menu",
    accent: "amber",
  },
  {
    slug: "waterloo",
    name: "Leake Street Arches",
    area: "Waterloo",
    tagline: "A cathedral to Philadelphia",
    summary:
      "Massive venue under Waterloo — batting cages, giant sports screen, and full dive-bar energy.",
    highlights: ["Batting cages", "Projection sports", "Games room"],
    address: "Leake Street Arches",
    postcode: "London SE1",
    mapQuery: "Passyunk Avenue Leake Street Arches Waterloo London",
    bookUrl: "/book",
    menuUrl: "/menu",
    accent: "violet",
  },
  {
    slug: "battersea",
    name: "Nine Elms",
    area: "Battersea",
    tagline: "Ministry of fun",
    summary:
      "Southwest London's go-to for American sports, terrace drinks, and Philly comfort food near Nine Elms.",
    highlights: ["Ambassador's Terrace", "Americana rock", "Embassy-adjacent"],
    address: "Nine Elms, Battersea",
    postcode: "London SW11",
    mapQuery: "Passyunk Avenue Nine Elms Battersea London",
    bookUrl: "/book",
    menuUrl: "/menu",
    accent: "teal",
  },
  {
    slug: "passyunk-play",
    name: "Passyunk Play",
    area: "Waterloo",
    tagline: "Drink, eat, compete",
    summary:
      "Self-serve beer wall, batting cages, shuffleboard, pool and more — next to the main Waterloo venue.",
    highlights: ["Self-serve beer", "Batting cages", "Shuffleboard & pool"],
    address: "Leake Street Arches",
    postcode: "London SE1",
    mapQuery: "Passyunk Play Leake Street Waterloo London",
    bookUrl: "/book",
    menuUrl: "/menu",
    accent: "orange",
  },
];

export const events = [
  {
    title: "NFL game day",
    venue: "All locations",
    date: "Weekly",
  },
  {
    title: "Weekend brunch",
    venue: "Kensington & Battersea",
    date: "Sat & Sun · 10am–3pm",
  },
  {
    title: "Private hire & parties",
    venue: "Waterloo & Battersea",
    date: "Enquire year-round",
  },
];

export const pillars = [
  {
    id: "eat",
    title: "Eat",
    description: "Cheesesteaks, wings, hoagies and the Citywide Special.",
    href: "/menu",
    size: "large" as const,
    icon: "🥪",
  },
  {
    id: "play",
    title: "Play",
    description: "Batting cages, shuffleboard, pool, darts and more.",
    href: "/locations",
    size: "small" as const,
    icon: "🎯",
  },
  {
    id: "watch",
    title: "Watch",
    description: "Big screens, cold beer and American sports in London.",
    href: "#locations",
    size: "small" as const,
    icon: "📺",
  },
];

export function getVenueBySlug(slug: string): Venue | undefined {
  return venues.find((v) => v.slug === slug);
}
