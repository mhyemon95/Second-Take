import "server-only";
import { cache } from "react";
import { isSanityConfigured } from "@/sanity/env";
import { sanitySource } from "./sanity-source";
import { seedSource } from "./seed-source";
import type { FilmQuery } from "@/lib/filters";

/**
 * Data access layer. Pages and components import ONLY from here.
 * Uses Sanity when NEXT_PUBLIC_SANITY_PROJECT_ID is set, otherwise the local demo content.
 */
const source = isSanityConfigured ? sanitySource : seedSource;

if (!isSanityConfigured && process.env.NODE_ENV !== "test") {
  console.warn("[second-take] Sanity is not configured — serving local demo content. See README › Sanity setup.");
}

export const dataSourceKind = source.kind;

export const getSiteSettings = cache(() => source.getSiteSettings());
export const getFeaturedMovie = cache((slug: string | null) => source.getFeaturedMovie(slug));
export const getGenres = cache(() => source.getGenres());
export const getReleaseYears = cache(() => source.getReleaseYears());
export const getMovieBySlug = cache((slug: string) => source.getMovieBySlug(slug));
export const getReviewsByMovie = cache((slug: string) => source.getReviewsByMovie(slug));
export const getMovieSlugs = cache(() => source.getMovieSlugs());
export const getMovies = (query: FilmQuery) => source.getMovies(query);
