# AGENTS.md

Project architecture reference for AI agents working on this codebase.

## Project Overview

Marketing website for 313 Handyman, a Detroit-area home repair service. Built with TanStack Start and deployed on Netlify. Ported from a static HTML site into a React/TypeScript application.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | CSS custom properties (Industrial Detroit design system) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
├── components/
│   ├── SiteNav.tsx        # Sticky top navigation with mobile hamburger menu
│   ├── SiteFooter.tsx     # Site-wide footer with links and contact info
│   └── TopBar.tsx         # Red announcement bar above the nav
├── routes/
│   ├── __root.tsx         # Root layout: HeadContent, Scripts, global CSS import
│   ├── index.tsx          # Homepage (/)
│   ├── services.tsx       # Services page (/services)
│   ├── service-area.tsx   # Service area map page (/service-area)
│   ├── reviews.tsx        # Reviews page (/reviews)
│   ├── blog.tsx           # Blog page (/blog)
│   ├── about.tsx          # About page (/about)
│   ├── contact.tsx        # Contact/quote form page (/contact)
│   ├── detroit.tsx        # City landing page (/detroit)
│   ├── warren.tsx         # City landing page (/warren)
│   ├── sterling-heights.tsx # City landing page (/sterling-heights)
│   ├── livonia.tsx        # City landing page (/livonia)
│   └── dearborn.tsx       # City landing page (/dearborn)
├── styles.css             # 313 Handyman design system (CSS custom properties, utility classes)
└── router.tsx             # TanStack Router setup
public/
├── sitemap.xml            # Submit to Google Search Console
└── robots.txt             # Search engine crawl rules
```

## Architecture Decisions

### dangerouslySetInnerHTML for page content
Each route renders its page-specific body HTML via `dangerouslySetInnerHTML`. This is intentional — the site was ported from static HTML and the content is fully controlled. The shared nav, top-bar, and footer are proper React components; only the unique middle content uses raw HTML injection.

### Shared layout via components, not nested routes
Rather than using TanStack Router's nested layout routes, each page manually composes `<TopBar />`, `<SiteNav />`, page content, and `<SiteFooter />`. This makes each page self-contained and matches how the original static site was built.

### Design system via CSS custom properties
All styling uses the design system from the original static site, now in `src/styles.css`. Color palette: `--red` (#d62828), `--navy` (#0a1628), `--gold` (#f7b731). Fonts: Barlow Condensed (display) + Lora (body), loaded from Google Fonts.

## File-Based Routing

Route paths correspond to filenames in `src/routes/`:
- `index.tsx` → `/`
- `service-area.tsx` → `/service-area`
- `sterling-heights.tsx` → `/sterling-heights`

## Adding New City Pages

Use `detroit.tsx` as a template:
1. Copy it to a new file (e.g., `src/routes/troy.tsx`)
2. Change `createFileRoute('/detroit')` to `createFileRoute('/troy')`
3. Update the route name, page title, meta description
4. Replace "Detroit" with the new city name in `pageContent`
5. Update county, nearby cities, and descriptive paragraphs

## Placeholder Data (Replace Before Launch)

- Phone: `(313) 000-0000`
- Email: `info@313handyman.com`
- Review count: `127`
- Job count: `500+`
- Years in business: `10+`

## Coding Conventions

- TypeScript strict mode
- `@/` path alias maps to `src/`
- Components: PascalCase
- Routes: kebab-case filenames matching their URL path

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
netlify dev      # Start with Netlify feature emulation (port 8888)
npm run build    # Production build
```
