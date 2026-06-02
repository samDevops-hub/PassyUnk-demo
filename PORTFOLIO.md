# Portfolio checklist — Passyunk concept site

Use this when presenting the project to clients or employers.

| Feature | Where to see it | URL |
|---------|-----------------|-----|
| Beautiful homepage | Hero, locations scroller, bento, events | `/` |
| Interactive menu | Category tabs + search filter | `/menu` |
| Table reservation form | Validated form + success state | `/book` |
| Google Maps | Embedded maps + “Open in Google Maps” | `/locations`, `/locations/[slug]` |
| Mobile responsiveness | Sticky bottom nav, swipe cards, responsive grids | All pages (resize browser or use phone) |
| Professional design | Consistent brand, typography, spacing | All pages |

## Demo notes for interviews

- **Menu** — Prices are sample data; explain you’d pull from CMS or API in production.
- **Booking** — Form validates client-side; production would use ResDiary, OpenTable, or email API.
- **Maps** — Google embed via search query; production might use Maps JavaScript API with a key.
- **Concept banner** — Remind viewers this is a pitch demo, not the live business site.

## Run & deploy

```bash
npm install
npm run dev
```

Deploy to Vercel and share the link in your portfolio.
