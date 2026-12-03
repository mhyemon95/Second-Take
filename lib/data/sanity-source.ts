import "server-only";
import type {
  FeaturedMovie,
  Genre,
  HomepageLayout,
  MovieDetail,
  MovieSummary,
  PaginatedMovies,
  SiteSettings,
  ThemePreference,
} from "@/types/movie";
import type { Review } from "@/types/review";
import { PAGE_SIZE } from "@/lib/filters";
import { averageHalfStars, toHalfStars, toParagraphs } from "@/lib/utils";
import { sanityFetch } from "@/sanity/lib/client";
import { toImageAsset, type SanityImageResult } from "@/sanity/lib/image";
import {
  featuredMovieBySlugQuery,
  featuredMovieFallbackQuery,
  genresQuery,
  movieBySlugQuery,
  movieSlugsQuery,
  paginatedMoviesQuery,
  releaseYearsQuery,
} from "@/sanity/queries/movies";
import { reviewsByMovieQuery } from "@/sanity/queries/reviews";
import { siteSettingsQuery } from "@/sanity/queries/settings";
import type { DataSource, MovieSlug } from "./types";

/* ---------- Raw GROQ result shapes ---------- */

interface RawMovieSummary {
  _id: string;
  title: string | null;
  slug: string;
  releaseYear: number | null;
  runtime: number | null;
  averageRating: number | null;
  reviewCount: number | null;
  genres: Genre[] | null;
  poster: SanityImageResult | null;
  heroImage: SanityImageResult | null;
}

interface RawFeaturedMovie extends RawMovieSummary {
  synopsis: string | null;
  director: string | null;
}

interface RawMovieDetail extends RawFeaturedMovie {
  story: string | null;
  cast: string[] | null;
  publishedAt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
}

interface RawReview {
  _id: string;
  title: string | null;
  slug: string | null;
  movieSlug: string;
  reviewerName: string | null;
  reviewerAvatar: SanityImageResult | null;
  reviewExcerpt: string | null;
  reviewBody: string | null;
  spoilerContent: string | null;
  storyRating: number | null;
  performancesRating: number | null;
  visualsRating: number | null;
  overallRating: number | null;
  publishedAt: string | null;
  featured: boolean;
}

interface RawSettings {
  siteTitle: string | null;
  logo: SanityImageResult | null;
  homepageLayout: HomepageLayout | null;
  featuredMovieSlug: string | null;
  themePreference: ThemePreference | null;
  footerDescription: string | null;
}

/* ---------- Mappers ---------- */

function mapSummary(raw: RawMovieSummary): MovieSummary {
  const title = raw.title ?? "Untitled";
  const poster = toImageAsset(raw.poster, `Poster for ${title}`, { width: 900, height: 675 });
  const heroImage = toImageAsset(raw.heroImage, `Still from ${title}`) ?? toImageAsset(raw.poster, `Still from ${title}`);
  return {
    _id: raw._id,
    title,
    slug: raw.slug,
    releaseYear: raw.releaseYear ?? 0,
    runtime: raw.runtime,
    genres: raw.genres ?? [],
    averageRating: toHalfStars(raw.averageRating),
    reviewCount: raw.reviewCount ?? 0,
    poster: poster ?? heroImage,
    heroImage,
  };
}

function mapFeatured(raw: RawFeaturedMovie): FeaturedMovie {
  return { ...mapSummary(raw), synopsis: raw.synopsis ?? "", director: raw.director };
}

function mapReview(raw: RawReview): Review {
  return {
    _id: raw._id,
    title: raw.title ?? "Untitled review",
    slug: raw.slug ?? raw._id,
    movieSlug: raw.movieSlug,
    reviewerName: raw.reviewerName ?? "Anonymous",
    reviewerAvatar: toImageAsset(raw.reviewerAvatar, raw.reviewerName ?? "Reviewer", { width: 96, height: 96 }),
    reviewExcerpt: raw.reviewExcerpt ?? "",
    reviewBody: toParagraphs(raw.reviewBody),
    spoilerContent: toParagraphs(raw.spoilerContent),
    storyRating: raw.storyRating ?? 0,
    performancesRating: raw.performancesRating ?? 0,
    visualsRating: raw.visualsRating ?? 0,
    overallRating: raw.overallRating ?? 0,
    publishedAt: raw.publishedAt ?? "",
    featured: raw.featured,
  };
}

/* ---------- Source ---------- */

export const sanitySource: DataSource = {
  kind: "sanity",

  async getSiteSettings(): Promise<SiteSettings> {
    const raw = await sanityFetch<RawSettings | null>(siteSettingsQuery, {}, ["siteSettings", "movie"]);
    return {
      siteTitle: raw?.siteTitle || "Second Take",
      logo: toImageAsset(raw?.logo, raw?.siteTitle || "Second Take"),
      homepageLayout: raw?.homepageLayout ?? "grid",
      featuredMovieSlug: raw?.featuredMovieSlug ?? null,
      themePreference: raw?.themePreference ?? "light",
      footerDescription: raw?.footerDescription ?? "",
    };
  },

  async getFeaturedMovie(slug) {
    const raw = slug
      ? await sanityFetch<RawFeaturedMovie | null>(featuredMovieBySlugQuery, { slug }, ["movie", "review"])
      : null;
    const movie = raw ?? (await sanityFetch<RawFeaturedMovie | null>(featuredMovieFallbackQuery, {}, ["movie", "review"]));
    return movie ? mapFeatured(movie) : null;
  },

  async getGenres() {
    return (await sanityFetch<Genre[] | null>(genresQuery, {}, ["genre"])) ?? [];
  },

  async getReleaseYears() {
    const years = (await sanityFetch<number[] | null>(releaseYearsQuery, {}, ["movie"])) ?? [];
    return [...years].sort((a, b) => b - a);
  },

  async getMovies(query): Promise<PaginatedMovies> {
    const run = (page: number) =>
      sanityFetch<{ items: RawMovieSummary[]; total: number }>(
        paginatedMoviesQuery(query.sort),
        {
          genre: query.genre,
          year: query.year,
          start: (page - 1) * PAGE_SIZE,
          end: page * PAGE_SIZE,
        },
        ["movie", "review", "genre"],
      );
    let page = query.page;
    let result = await run(page);
    const totalPages = Math.max(1, Math.ceil(result.total / PAGE_SIZE));
    if (page > totalPages) {
      page = totalPages;
      result = await run(page);
    }
    return { items: result.items.map(mapSummary), total: result.total, page, pageSize: PAGE_SIZE, totalPages };
  },

  async getMovieBySlug(slug): Promise<MovieDetail | null> {
    const [raw, reviews] = await Promise.all([
      sanityFetch<RawMovieDetail | null>(movieBySlugQuery, { slug }, ["movie", "review", "genre"]),
      this.getReviewsByMovie(slug),
    ]);
    if (!raw) return null;
    return {
      ...mapFeatured(raw),
      story: toParagraphs(raw.story),
      cast: raw.cast ?? [],
      publishedAt: raw.publishedAt,
      seoTitle: raw.seoTitle,
      seoDescription: raw.seoDescription,
      categoryRatings: {
        story: averageHalfStars(reviews.map((r) => r.storyRating)),
        performances: averageHalfStars(reviews.map((r) => r.performancesRating)),
        visuals: averageHalfStars(reviews.map((r) => r.visualsRating)),
      },
    };
  },

  async getReviewsByMovie(slug): Promise<Review[]> {
    const raw = (await sanityFetch<RawReview[] | null>(reviewsByMovieQuery, { slug }, ["review", "movie"])) ?? [];
    return raw.map(mapReview);
  },

  async getMovieSlugs(): Promise<MovieSlug[]> {
    return (await sanityFetch<MovieSlug[] | null>(movieSlugsQuery, {}, ["movie"])) ?? [];
  },
};
