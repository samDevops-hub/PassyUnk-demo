export type Venue = {
  slug: string;
  name: string;
  area: string;
  tagline: string;
  badge?: string;
  summary: string;
  highlights: string[];
  bookUrl: string;
  menuUrl: string;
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
    bookUrl: "https://passyunkavenue.com/",
    menuUrl: "https://passyunkavenue.com/",
  },
  {
    slug: "fitzrovia",
    name: "Cleveland Street",
    area: "Fitzrovia",
    tagline: "The O.G.",
    summary:
      "Jay Rayner-approved cheesesteaks and a backstreet dive-bar atmosphere in the heart of Fitzrovia.",
    highlights: ["Philly-Italian menu", "Baseball on screen", "Neon dive-bar vibe"],
    bookUrl: "https://passyunkavenue.com/",
    menuUrl: "https://passyunkavenue.com/",
  },
  {
    slug: "waterloo",
    name: "Leake Street Arches",
    area: "Waterloo",
    tagline: "A cathedral to Philadelphia",
    summary:
      "Massive venue under Waterloo — batting cages, giant sports screen, and full dive-bar energy.",
    highlights: ["Batting cages", "Projection sports", "Games room"],
    bookUrl: "https://passyunkavenue.com/",
    menuUrl: "https://passyunkavenue.com/",
  },
  {
    slug: "battersea",
    name: "Nine Elms",
    area: "Battersea",
    tagline: "Ministry of fun",
    summary:
      "Southwest London's go-to for American sports, terrace drinks, and Philly comfort food near Nine Elms.",
    highlights: ["Ambassador's Terrace", "Americana rock", "Embassy-adjacent"],
    bookUrl: "https://passyunkavenue.com/",
    menuUrl: "https://passyunkavenue.com/",
  },
  {
    slug: "passyunk-play",
    name: "Passyunk Play",
    area: "Waterloo",
    tagline: "Drink, eat, compete",
    summary:
      "Self-serve beer wall, batting cages, shuffleboard, pool and more — next to the main Waterloo venue.",
    highlights: ["Self-serve beer", "Batting cages", "Shuffleboard & pool"],
    bookUrl: "https://passyunkavenue.com/",
    menuUrl: "https://passyunkavenue.com/",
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
    href: "#locations",
  },
  {
    id: "play",
    title: "Play",
    description: "Batting cages, shuffleboard, pool, darts and more.",
    href: "/locations",
  },
  {
    id: "watch",
    title: "Watch",
    description: "Big screens, cold beer and American sports in London.",
    href: "#locations",
  },
];

export function getVenueBySlug(slug: string): Venue | undefined {
  return venues.find((v) => v.slug === slug);
}
