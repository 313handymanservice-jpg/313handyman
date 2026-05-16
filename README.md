# 313 Handyman

Website for 313 Handyman, Detroit's local home repair and handyman service. The site covers the Detroit metro area across Wayne, Oakland, Macomb, and Washtenaw Counties.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | CSS custom properties (Industrial Detroit design system) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, services overview, and call-to-action |
| `/services` | Full services catalog (drywall, painting, plumbing, electrical, etc.) |
| `/service-area` | Interactive map and full list of 30+ covered cities |
| `/reviews` | Customer reviews and testimonials |
| `/blog` | Home repair tips and articles |
| `/about` | About the business |
| `/contact` | Contact form and quote request |
| `/detroit` | City landing page — Detroit |
| `/warren` | City landing page — Warren |
| `/sterling-heights` | City landing page — Sterling Heights |
| `/livonia` | City landing page — Livonia |
| `/dearborn` | City landing page — Dearborn |

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at http://localhost:3000 (or port 8888 if using Netlify CLI).

Using Netlify CLI for local emulation of all Netlify features:

```bash
netlify dev
```

## Before Going Live

Replace placeholder values in the source files:
- `(313) 000-0000` → real phone number
- `info@313handyman.com` → real email address
- `127` → actual review count
- `500+` → actual job count
- `10+` → actual years in business

Submit `public/sitemap.xml` to Google Search Console after deploying.
