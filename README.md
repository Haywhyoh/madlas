# Madlas Global

Marketing website for **Madlas Global**, a steel manufacturing & fabrication
company. Built with the latest **Next.js (App Router)**, TypeScript, and
Tailwind CSS v4, styled in a **gold / black / white** industrial theme.

## Tech Stack

- **Next.js 16** (App Router, React 19, Turbopack)
- **TypeScript**
- **Tailwind CSS v4**
- **Payload CMS 3** (SQLite) for Team, Projects & Machines content
- Fully static-friendly rendering for non-CMS pages; Team/Projects/Machines load from Payload

## SEO Features

- Centralized metadata builder (`src/lib/seo.ts`) — canonical URLs, Open
  Graph, Twitter cards, and keyword tags on every route.
- Structured data (JSON-LD) for `Organization`, `WebSite`, `BreadcrumbList`,
  `Service`, `Article`, and `FAQPage` (`src/lib/json-ld.ts`).
- Dynamic `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`
  (`src/app/sitemap.ts`, `robots.ts`, `manifest.ts`).
- Semantic HTML (`header`/`nav`/`main`/`section`/`article`/`footer`), a single
  `<h1>` per page, and a "skip to content" link.
- `next/font` (Oswald + Inter, `display: swap`) for fast, self-hosted fonts.
- Descriptive `alt`/`aria` attributes and accessible focus states.

## Pages

| Route | Description |
| --- | --- |
| `/` | Full homepage (hero, services, process, team, testimonials, projects, blog, FAQ, CTA) |
| `/about` | Company story, mission/vision, values, timeline, team |
| `/services` | Full service catalog with details |
| `/products` | Product catalog with specs |
| `/projects` | Project/portfolio showcase |
| `/blog` + `/blog/[slug]` | Blog listing and individual article pages (SSG) |
| `/contact` | Contact form, contact details, map placeholder |
| `/privacy-policy`, `/terms-of-service` | Legal placeholder pages |

## Getting Started

Requires **Node.js 22.23.5+** (Payload’s supported range).

```bash
npm install --legacy-peer-deps
cp .env.example .env   # then set PAYLOAD_SECRET
npm run seed           # optional: import existing team + projects + machines
npm run dev
```

- Site: [http://localhost:3000](http://localhost:3000)
- Admin: [http://localhost:3000/admin](http://localhost:3000/admin) — create the first user on first visit

## CMS

Editable in Payload admin:

| Collection | Used on |
| --- | --- |
| **Team** | `/team`, homepage & about leadership strip |
| **Projects** | `/projects`, homepage & services showcase (cover image, gallery photos, YouTube videos) |
| **Machines** | Homepage workshop hire section |
| **Blog Posts** | `/blog`, `/blog/[slug]`, homepage preview |
| **Media** | Photos for team, projects, and machines |

Other content (services, FAQs, etc.) still lives in `src/lib/data.ts`.

```bash
npm run generate:types      # refresh src/payload-types.ts after schema changes
npm run generate:importmap  # refresh admin import map after admin component changes
npm run seed                # idempotent seed of team + projects + machines + posts from static data
```

SQLite DB file: `data/madlas.db` (gitignored). Uploads: `public/media/`.

## Build

```bash
npm run build
npm run start
```

## Notes

- Update `src/lib/site-config.ts` with real contact details, social links,
  and domain before deploying.
### Docker env / secrets

Real secrets are **runtime-only**. They are not baked into the image
(`.dockerignore` excludes `.env*`).

On the server:

```bash
cp .env.example .env
openssl rand -hex 32   # paste into PAYLOAD_SECRET=
docker compose up -d
```

`docker-compose.yml` reads `.env` via `env_file` and requires `PAYLOAD_SECRET`.
SQLite + uploads persist in named volumes (`madlas_data`, `madlas_media`).
