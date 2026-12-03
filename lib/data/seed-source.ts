import "server-only";
import type { FeaturedMovie, Genre, MovieDetail, MovieSummary, PaginatedMovies, SiteSettings } from "@/types/movie";
import type { Review } from "@/types/review";
import type { FilmQuery } from "@/lib/filters";
import { PAGE_SIZE } from "@/lib/filters";
import { averageHalfStars } from "@/lib/utils";
import { seedGenres, seedMovies, seedReviews, seedSettings, type SeedMovie } from "@/sanity/seed/data";
import type { DataSource, MovieSlug } from "./types";

/**
 * Local demo source — used ONLY when no Sanity project is configured.
 * Mirrors the GROQ queries' filtering, sorting, pagination and rating logic.
 */

const genreById = new Map<string, Genre>(
  seedGenres.map((g) => [g.slug, { _id: `genre-${g.slug}`, title: g.title, slug: g.slug, description: g.description }]),
);

function reviewsFor(slug: string) {
  return seedReviews.filter((r) => r.movie === slug);
}

function toSummary(m: SeedMovie): MovieSummary {
  const scored = reviewsFor(m.slug);
  const image = { url: `/demo/${m.image}`, alt: m.imageAlt };
  return {
    _id: `movie-${m.slug}`,
    title: m.title,
    slug: m.slug,
    releaseYear: m.releaseYear,
    runtime: m.runtime,
    genres: m.genres.map((g) => genreById.get(g)).filter((g): g is Genre => Boolean(g)),
    averageRating: averageHalfStars(scored.map((r) => r.overallRating)) ?? m.averageRating,
    reviewCount: scored.length,
    poster: image,
    heroImage: image,
  };
}

function toFeatured(m: SeedMovie): FeaturedMovie {
  return { ...toSummary(m), synopsis: m.synopsis, director: m.director };
}

const sorters: Record<FilmQuery["sort"], (a: MovieSummary, b: MovieSummary) => number> = {
  rating: (a, b) =>
    (b.averageRating ?? -1) - (a.averageRating ?? -1) || b.releaseYear - a.releaseYear || a.title.localeCompare(b.title),
  newest: (a, b) => b.releaseYear - a.releaseYear || a.title.localeCompare(b.title),
  oldest: (a, b) => a.releaseYear - b.releaseYear || a.title.localeCompare(b.title),
};

export const seedSource: DataSource = {
  kind: "demo",

  async getSiteSettings(): Promise<SiteSettings> {
    return {
      siteTitle: seedSettings.siteTitle,
      logo: null,
      homepageLayout: seedSettings.homepageLayout,
      featuredMovieSlug: seedSettings.featuredMovie,
      themePreference: seedSettings.themePreference,
      footerDescription: seedSettings.footerDescription,
    };
  },

  async getFeaturedMovie(slug) {
    const bySlug = slug ? seedMovies.find((m) => m.slug === slug) : undefined;
    const fallback = [...seedMovies].sort(
      (a, b) => Number(b.featured) - Number(a.featured) || (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99),
    )[0];
    const movie = bySlug ?? fallback;
    return movie ? toFeatured(movie) : null;
  },

  async getGenres() {
    return [...genreById.values()].sort((a, b) => a.title.localeCompare(b.title));
  },

  async getReleaseYears() {
    return [...new Set(seedMovies.map((m) => m.releaseYear))].sort((a, b) => b - a);
  },

  async getMovies(query): Promise<PaginatedMovies> {
    const filtered = seedMovies
      .filter((m) => (query.genre ? m.genres.includes(query.genre) : true))
      .filter((m) => (query.year ? m.releaseYear === query.year : true))
      .map(toSummary)
      .sort(sorters[query.sort]);
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const page = Math.min(query.page, totalPages);
    const start = (page - 1) * PAGE_SIZE;
    return { items: filtered.slice(start, start + PAGE_SIZE), total, page, pageSize: PAGE_SIZE, totalPages };
  },

  async getMovieBySlug(slug): Promise<MovieDetail | null> {
    const m = seedMovies.find((x) => x.slug === slug);
    if (!m) return null;
    const reviews = reviewsFor(slug);
    return {
      ...toFeatured(m),
      story: m.story,
      cast: m.cast,
      publishedAt: m.publishedAt,
      seoTitle: null,
      seoDescription: null,
      categoryRatings: {
        story: averageHalfStars(reviews.map((r) => r.storyRating)),
        performances: averageHalfStars(reviews.map((r) => r.performancesRating)),
        visuals: averageHalfStars(reviews.map((r) => r.visualsRating)),
      },
    };
  },

  async getReviewsByMovie(slug): Promise<Review[]> {
    return reviewsFor(slug)
      .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false) || b.publishedAt.localeCompare(a.publishedAt))
      .map((r) => ({
        _id: `review-${r.slug}`,
        title: r.title,
        slug: r.slug,
        movieSlug: r.movie,
        reviewerName: r.reviewerName,
        reviewerAvatar: null,
        reviewExcerpt: r.reviewExcerpt,
        reviewBody: r.reviewBody,
        spoilerContent: r.spoilerContent ?? [],
        storyRating: r.storyRating,
        performancesRating: r.performancesRating,
        visualsRating: r.visualsRating,
        overallRating: r.overallRating,
        publishedAt: r.publishedAt,
        featured: r.featured ?? false,
      }));
  },

  async getMovieSlugs(): Promise<MovieSlug[]> {
    return seedMovies.map((m) => ({ slug: m.slug, updatedAt: m.publishedAt }));
  },
};
