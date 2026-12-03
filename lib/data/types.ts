import type { FeaturedMovie, Genre, MovieDetail, PaginatedMovies, SiteSettings } from "@/types/movie";
import type { Review } from "@/types/review";
import type { FilmQuery } from "@/lib/filters";

export interface MovieSlug {
  slug: string;
  updatedAt: string;
}

/** Contract implemented by both the Sanity source and the local demo source. */
export interface DataSource {
  kind: "sanity" | "demo";
  getSiteSettings(): Promise<SiteSettings>;
  getFeaturedMovie(slug: string | null): Promise<FeaturedMovie | null>;
  getGenres(): Promise<Genre[]>;
  getReleaseYears(): Promise<number[]>;
  getMovies(query: FilmQuery): Promise<PaginatedMovies>;
  getMovieBySlug(slug: string): Promise<MovieDetail | null>;
  getReviewsByMovie(slug: string): Promise<Review[]>;
  getMovieSlugs(): Promise<MovieSlug[]>;
}
