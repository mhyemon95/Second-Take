# Second Take — Editorial Film Review Website

**Second Take** is a cinema magazine and film-review web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Sanity Headless CMS**.

---

## Features

- **Editorial Magazine Aesthetic**: Minimalist typography (`Instrument Serif` + `Inter`), warm cream light theme, cinema charcoal dark theme, and brick-red accents powered by CSS custom properties.
- **Configurable Homepage Layouts**:
  - **Card Grid (`grid`)**: 3-column ticket-style film cards with pagination.
  - **Slider / Reel (`slider`)**: Auto-looping horizontal carousel with hover/focus pause, previous/next buttons, indicator bars, and keyboard arrow navigation.
  - **Horizontal Film List (`list`)**: Compact full-width editorial rows with thumbnails and right-aligned ratings.
  - Controlled via **Sanity Site Settings** (`homepageLayout`), with `?layout=grid|slider|list` URL override for review and QA.
- **Light & Dark Themes**: Single component tree driven by `data-theme` and CSS variables; default controlled in Sanity (`themePreference`) with `?theme=light|dark` override and localStorage persistence.
- **Server-Driven Filtering, Sorting & Pagination**:
  - Filter by **Genre** and **Release Year** simultaneously.
  - Sort by **Highest Rated**, **Newest First**, or **Oldest First**.
  - Paginated GROQ queries (`[$start...$end]` + `count()`) preserving filter state in URL query parameters without full page reloads.
- **Dynamic Movie Detail & Reviews (`/movies/[slug]`)**:
  - Hero still, synopsis, story notes, director, cast, and metadata.
  - Overall star rating plus **Story**, **Performances**, and **Visuals** breakdown.
  - Accessible **Show Spoilers / Hide Spoilers** interaction (`aria-expanded`, `aria-controls`, keyboard support) hidden by default.
- **Real Sanity CMS + Embedded Studio (`/studio`)**:
  - Schemas for `movie`, `review`, `genre`, and `siteSettings`.
  - Tag-based on-demand revalidation via `POST /api/revalidate`.
  - Clean local demo fallback (`sanity/seed/data.ts`) when no Sanity credentials are configured, plus a one-command seed script (`npm run seed`) to populate a real Sanity dataset.
- **SEO & Accessibility**: Dynamic per-movie Open Graph metadata, `sitemap.xml`, `robots.txt`, semantic landmarks, skip link, visible focus rings, and screen-reader-friendly star ratings.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, Server Components by default)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 + CSS design tokens
- **CMS**: Sanity v3 (`next-sanity`, `@sanity/image-url`, `@sanity/vision`)
- **Icons**: Lucide React
- **Fonts**: `next/font/google` (`Instrument Serif`, `Inter`)
- **Deployment**: Vercel

---

## Folder Structure

```text
app/
  layout.tsx                  # Root layout, fonts, ThemeScript, base metadata
  page.tsx                    # Homepage (Editor's Pick + Discover Films)
  globals.css                 # Tailwind v4 + light/dark CSS variables
  loading.tsx                 # Route loading skeleton
  error.tsx                   # Error boundary
  not-found.tsx               # 404 page
  sitemap.ts                  # Dynamic XML sitemap
  robots.ts                   # Robots rules
  api/revalidate/route.ts     # Sanity webhook tag revalidation
  movies/
    page.tsx                  # All Films archive
    [slug]/
      page.tsx                # Dynamic movie detail + reviews
      loading.tsx             # Movie detail skeleton
  studio/[[...tool]]/page.tsx # Embedded Sanity Studio
components/
  layout/                     # Header, Footer, SiteShell
  home/                       # EditorsPick, DiscoverFilms, FilmFilters, FilmCarousel, FilmList, FilmRow
  movies/                     # MovieHero, MovieCard, MovieRating, MovieMetadata
  reviews/                    # ReviewSection, ReviewCard, SpoilerToggle
  studio/                     # StudioClient
  theme/                      # ThemeScript
  ui/                         # Button, Select, Pagination, LoadingState, EmptyState
lib/
  data/                       # Data access layer (Sanity source + Demo fallback)
  filters.ts                  # URL query parsing and update helpers
  utils.ts                    # Formatting and helper utilities
sanity/
  env.ts                      # Environment parsing & revalidation config
  lib/                        # Sanity client & image URL builder
  queries/                    # Typed GROQ queries (movies, reviews, settings)
  schemas/                    # Sanity document schemas
  seed/data.ts                # Demo dataset (also used by scripts/seed-sanity.ts)
scripts/
  seed-sanity.ts              # Uploads demo content & images to Sanity
types/
  movie.ts                    # Movie, Genre, SiteSettings, PaginatedMovies types
  review.ts                   # Review types
```

---

## Installation & Local Development

### Prerequisites

- Node.js 20+ (tested on Node 22)
- npm 10+

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

> **Running without Sanity credentials:** If `NEXT_PUBLIC_SANITY_PROJECT_ID` is left empty, the app automatically serves the local demo dataset in `sanity/seed/data.ts` and notes this in the footer. Connect a Sanity project (below) to enable live CMS editing and `/studio`.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful QA query parameters:
- `/?layout=grid` — Card grid layout
- `/?layout=slider` — Auto-looping carousel layout
- `/?layout=list` — Horizontal film list layout
- `/?theme=dark` / `/?theme=light` — Switch and persist dark/light theme

---

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | For live CMS | Sanity project ID (e.g. `abcd1234`). Leave blank for local demo data. |
| `NEXT_PUBLIC_SANITY_DATASET` | For live CMS | Dataset name (default: `production`). |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Optional | Sanity API date version (default: `2025-01-01`). |
| `SANITY_API_READ_TOKEN` | Private datasets | Read token if your Sanity dataset is private. |
| `SANITY_API_WRITE_TOKEN` | For seeding | Editor-level token used only by `npm run seed`. Never expose publicly. |
| `SANITY_REVALIDATE_SECRET` | Recommended | Shared secret for the `/api/revalidate` Sanity webhook. |
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical URL for Open Graph, `sitemap.xml`, and `robots.txt`. |

---

## Sanity CMS Setup

### 1. Create a Sanity project

Create a project at [sanity.io/manage](https://www.sanity.io/manage) (or run `npx sanity init` and copy the Project ID).

### 2. Configure CORS origins

In Sanity Manage → **API → CORS origins**, add:
- `http://localhost:3000` (with **Allow credentials** enabled)
- Your production Vercel domain (e.g. `https://second-take.vercel.app`, with **Allow credentials** enabled)

### 3. Add credentials to `.env.local`

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_WRITE_TOKEN=your_editor_token
SANITY_REVALIDATE_SECRET=a_long_random_secret
```

### 4. Seed sample movies, genres, reviews & settings (optional)

```bash
npx tsx --env-file=.env.local scripts/seed-sanity.ts
```

This uploads the 17 sample films (with images), 8 genres, 15 reviews (including spoilers), and `siteSettings` into your Sanity dataset.

### 5. Configure instant publishing webhook (recommended)

In Sanity Manage → **API → Webhooks → Create webhook**:
- **URL**: `https://<your-domain>/api/revalidate`
- **Dataset**: `production`
- **Trigger on**: Create, Update, Delete
- **Projection**: `{ "_type": _type }`
- **Secret**: Same value as `SANITY_REVALIDATE_SECRET`

Without a webhook, pages still revalidate automatically every 60 seconds.

---

## Sanity Schemas & Content Workflow

Open `/studio` to manage content:

- **Movie (`movie`)**: Title, slug, card poster, hero still, release year, genre references, runtime, synopsis, story, director, cast, optional editorial fallback rating, featured flags, published date, SEO title & description.
- **Review (`review`)**: Title, slug, reference to a `movie`, reviewer name & avatar, excerpt, spoiler-free review body, optional spoiler content, category ratings (`storyRating`, `performancesRating`, `visualsRating`, `overallRating` on a 0–5 scale), published date, featured flag.
- **Genre (`genre`)**: Title, slug, description.
- **Site Settings (`siteSettings`)**: Singleton controlling `siteTitle`, optional `logo`, `homepageLayout` (`grid`, `slider`, or `list`), `featuredMovie` (Editor's Pick), `themePreference` (`light`, `dark`, `system`), and `footerDescription`.

### How to add a movie
1. Open `/studio` → **Movies** → **Create**.
2. Fill in Title, click **Generate** on Slug, add Release Year, select at least one Genre, upload Poster/Hero images with alt text, and enter a Synopsis.
3. Click **Publish**.

### How to add a review
1. Open `/studio` → **Reviews** → **Create**.
2. Select the target **Movie**, enter Reviewer Name, Review Title, Review Body, and 0–5 ratings for Story, Performances, Visuals, and Overall.
3. Optionally add text in **Spoiler Content** — it will automatically render behind the **Show spoilers** button.
4. Click **Publish**. The movie's average rating and review count update automatically.

### How to change the homepage layout or theme
1. Open `/studio` → **Site Settings**.
2. Choose **Card Grid**, **Slider / Auto-looping Reel**, or **Horizontal Film List** under **Homepage Film Layout** (and Light/Dark/System under **Default Theme**).
3. Click **Publish**.

---

## Build & Quality Checks

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint
npm run build       # Production Next.js build
npm run start       # Run production server locally
```

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [vercel.com/new](https://vercel.com/new).
3. Add the environment variables from `.env.example` (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_REVALIDATE_SECRET`, `NEXT_PUBLIC_SITE_URL`).
4. Deploy.
5. Add your deployed Vercel URL to Sanity Manage → **API → CORS origins** (with credentials allowed) and point your Sanity webhook to `https://<your-vercel-domain>/api/revalidate`.
