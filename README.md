# Second Take

An editorial film review website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Sanity Headless CMS**.

**Live Demo:** [https://second-take-teal.vercel.app](https://second-take-teal.vercel.app)

| Quick Preview Links | URL |
| --- | --- |
| Homepage — Horizontal List *(Default)* | [second-take-teal.vercel.app](https://second-take-teal.vercel.app) |
| Homepage — Card Grid | [/?layout=grid](https://second-take-teal.vercel.app/?layout=grid) |
| Homepage — Slider / Auto-looping Reel | [/?layout=slider](https://second-take-teal.vercel.app/?layout=slider) |
| Dark Theme | [/?theme=dark](https://second-take-teal.vercel.app/?theme=dark) |
| Movie Detail & Spoiler Toggle | [/movies/the-quiet-harbor](https://second-take-teal.vercel.app/movies/the-quiet-harbor) |
| Embedded Sanity Studio | [/studio](https://second-take-teal.vercel.app/studio) |

---

## Features

- **Editorial Design:** Warm cream (`#F7F4ED`) light theme and charcoal (`#1C1A17`) dark theme powered by CSS variables, `Instrument Serif` headings, and `Geist` body typography.
- **3 Configurable Homepage Layouts:** Switch between **Horizontal List**, **Card Grid**, and **Slider / Reel** from Sanity Studio (`Site Settings`) — no duplicated homepage code.
- **Server-Driven Discovery:** Combined **Genre** + **Release Year** filtering, **Highest Rated / Newest / Oldest** sorting, and paginated GROQ queries with URL state persistence.
- **Dynamic Movie Details (`/movies/[slug]`):** Hero photography, synopsis, story, credits, overall + category ratings (**Story**, **Performances**, **Visuals**), and accessible **Show / Hide Spoilers** toggle.
- **Real Headless CMS:** Embedded Sanity Studio at `/studio`, live GROQ queries, tag-based on-demand ISR (`/api/revalidate`), and a local demo fallback when no Sanity env vars are set.
- **Production Ready:** Dynamic Open Graph metadata, `sitemap.xml`, `robots.txt`, loading/empty/error/404 states, and responsive Desktop, Tablet, and Mobile layouts.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, Server Components by default)
- **Language:** TypeScript (`strict`)
- **Styling:** Tailwind CSS v4 + CSS Design Tokens
- **CMS:** Sanity v3 (`next-sanity`, `@sanity/image-url`, `@sanity/vision`)
- **Icons & Fonts:** Lucide React, `next/font/google` (`Instrument Serif`, `Geist`)
- **Hosting:** Vercel

---

## Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env.local

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **No Sanity project yet?** Leave `NEXT_PUBLIC_SANITY_PROJECT_ID` blank in `.env.local` — the site automatically runs with the local demo dataset in `sanity/seed/data.ts`.

---

## Connect Sanity CMS

1. Create a free project at [sanity.io/manage](https://www.sanity.io/manage) and copy your **Project ID**.
2. In **API → CORS origins**, add `http://localhost:3000` (check **Allow credentials**).
3. Add your credentials to `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
SANITY_API_WRITE_TOKEN=your_editor_token
SANITY_REVALIDATE_SECRET=your_random_secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. *(Optional)* Seed 17 sample movies (with images), 8 genres, 15 reviews, and Site Settings in one command:

```bash
npx tsx --env-file=.env.local scripts/seed-sanity.ts
```

5. Restart `npm run dev` and open [http://localhost:3000/studio](http://localhost:3000/studio).

---

## Managing Content in Sanity Studio (`/studio`)

| Task | Steps in `/studio` |
| --- | --- |
| **Add a Movie** | **Movies → Create** → enter title, generate slug, add poster/hero image with alt text, release year, genre, runtime, synopsis → **Publish**. |
| **Add a Review** | **Reviews → Create** → pick the **Movie**, add reviewer name, body, 0–5 ratings (Story, Performances, Visuals, Overall), optional **Spoiler Content** → **Publish**. |
| **Change Homepage Layout** | **Site Settings → Homepage Film Layout** → pick `Horizontal Film List`, `Card Grid`, or `Slider` → **Publish**. |
| **Change Default Theme** | **Site Settings → Default Theme** → pick `Light`, `Dark`, or `System` → **Publish**. |

### Instant Publishing Webhook

In Sanity Manage → **API → Webhooks → Create webhook**:
- **URL:** `https://<your-domain>/api/revalidate`
- **Dataset:** `production`
- **Trigger on:** Create, Update, Delete
- **Projection:** `{ "_type": _type }`
- **Secret:** Same value as `SANITY_REVALIDATE_SECRET`

---

## Project Structure

```text
app/
  layout.tsx                  # Fonts, ThemeScript, base SEO metadata
  page.tsx                    # Homepage (Editor's Pick + Discover Films)
  movies/page.tsx             # All Films archive
  movies/[slug]/page.tsx      # Dynamic movie detail + reviews
  studio/[[...tool]]/page.tsx # Embedded Sanity Studio
  api/revalidate/route.ts     # Sanity webhook tag revalidation
components/
  home/                       # EditorsPick, DiscoverFilms, FilmFilters, FilmCarousel, FilmList, FilmRow
  movies/                     # MovieCard, MovieHero, MovieRating, MovieMetadata
  reviews/                    # ReviewSection, ReviewCard, SpoilerToggle
  layout/                     # Header, SiteShell
  ui/                         # Button, Select, Pagination, LoadingState, EmptyState
lib/
  data/                       # Unified data layer (Sanity source + local demo fallback)
  filters.ts                  # URL query parsing & update helpers
sanity/
  schemas/                    # movie, review, genre, siteSettings
  queries/                    # Typed GROQ queries
  lib/                        # Sanity client & image URL builder
scripts/
  seed-sanity.ts              # One-command Sanity dataset seeder
```

---

## Scripts

```bash
npm run dev        # Start local dev server
npm run typecheck  # TypeScript strict check
npm run lint       # ESLint check
npm run build      # Production build
npm run start      # Run production server locally
```

---

## Deploy to Vercel

1. Import this GitHub repository at [vercel.com/new](https://vercel.com/new).
2. Add the environment variables from `.env.example` (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`, `SANITY_REVALIDATE_SECRET`, `NEXT_PUBLIC_SITE_URL`).
3. Click **Deploy**.
4. Add your live Vercel URL to Sanity Manage → **API → CORS origins** (with **Allow credentials** enabled) and set the webhook URL to `https://<your-domain>/api/revalidate`.
