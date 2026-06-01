# Passyunk Avenue — Concept redesign (React / Next.js)

Mobile-first pitch demo: simpler homepage, location cards, sticky Book bar. **Not affiliated** with Passyunk Avenue.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If `npm install` fails with certificate errors, try another network, or temporarily:

```bash
npm config set strict-ssl false
npm install
npm config set strict-ssl true
```

## Deploy (free)

1. Push to GitHub.
2. Import project in [Vercel](https://vercel.com).
3. Use a subdomain like `passyunk-demo.youragency.co.uk` — not a name that looks like the real business.

## Pitch checklist

- [ ] Record 60–90s Loom: current site on phone → this concept
- [ ] Add your agency name to `ConceptBanner` and footer
- [ ] Replace placeholder `bookUrl` / `menuUrl` in `src/data/venues.ts` with real booking links (with client permission)
- [ ] Do not index this demo (`robots: noindex` is set in `layout.tsx`)
- [ ] One LinkedIn/email to marketing or GM — link to Loom + demo URL

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Hero, 5 location cards, Eat/Play/Watch, 3 events |
| `/locations` | All venues |
| `/locations/kensington` | Sample detail page (template for other venues) |

## Customize

- **Venues & events:** `src/data/venues.ts`
- **Colours:** `tailwind.config.ts` (`brand.*`)
- **Disclaimer:** `src/components/ConceptBanner.tsx`

## Production build

```bash
npm run build
npm start
```
