/** A resolved, render-ready image (Sanity asset or local demo file). */
export interface ImageAsset {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  /** Low-quality base64 placeholder, when available. */
  lqip?: string;
}

export interface Genre {
  _id: string;
  title: string;
  slug: string;
  description?: string;
}

/** Minimal shape used by cards, rows and listings. */
export interface MovieSummary {
  _id: string;
  title: string;
  slug: string;
  releaseYear: number;
  genres: Genre[];
  runtime: number | null;
  /** 0–5 star score: average of scored reviews, falling back to the editorial score. Null = unrated. */
  averageRating: number | null;
  reviewCount: number;
  poster: ImageAsset | null;
  heroImage: ImageAsset | null;
}

/** Featured film shown in the Editor's Pick section. */
export interface FeaturedMovie extends MovieSummary {
  synopsis: string;
  director: string | null;
}

export interface CategoryRatings {
  story: number | null;
  performances: number | null;
  visuals: number | null;
}

/** Full movie document used by the detail page. */
export interface MovieDetail extends FeaturedMovie {
  story: string[];
  cast: string[];
  publishedAt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  categoryRatings: CategoryRatings;
}

export type HomepageLayout = "slider" | "grid" | "list";
export type ThemePreference = "light" | "dark" | "system";

export interface SiteSettings {
  siteTitle: string;
  logo: ImageAsset | null;
  homepageLayout: HomepageLayout;
  featuredMovieSlug: string | null;
  themePreference: ThemePreference;
  footerDescription: string;
}

export interface PaginatedMovies {
  items: MovieSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
