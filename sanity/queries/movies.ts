import { defineQuery } from "next-sanity";

export const imageProjection = /* groq */ `{
  alt,
  hotspot,
  crop,
  asset->{ _id, url, metadata { lqip, dimensions { width, height } } }
}`;

export const movieSummaryProjection = /* groq */ `{
  _id,
  title,
  "slug": slug.current,
  releaseYear,
  runtime,
  "averageRating": coalesce(
    round(math::avg(*[_type == "review" && movie._ref == ^._id && defined(overallRating)].overallRating) * 2) / 2,
    averageRating
  ),
  "reviewCount": count(*[_type == "review" && movie._ref == ^._id && defined(overallRating)]),
  "genres": coalesce(genres[]->{ _id, title, "slug": slug.current }, []),
  poster ${imageProjection},
  heroImage ${imageProjection}
}`;

export const featuredMovieProjection = /* groq */ `{
  ...${movieSummaryProjection},
  synopsis,
  director
}`;

const movieFilter = /* groq */ `_type == "movie" && defined(slug.current)
  && ($genre == null || $genre in genres[]->slug.current)
  && ($year == null || releaseYear == $year)`;

/**
 * Order clauses are whitelisted — never interpolate user input.
 * They run after projection so "Highest rated" uses the computed review average; unrated films sort last.
 */
export const MOVIE_ORDER = {
  rating: "coalesce(averageRating, -1) desc, releaseYear desc, title asc",
  newest: "releaseYear desc, title asc",
  oldest: "releaseYear asc, title asc",
} as const;

export function paginatedMoviesQuery(sort: keyof typeof MOVIE_ORDER): string {
  return /* groq */ `{
    "items": *[${movieFilter}] ${movieSummaryProjection} | order(${MOVIE_ORDER[sort]}) [$start...$end],
    "total": count(*[${movieFilter}])
  }`;
}

export const featuredMovieBySlugQuery = defineQuery(
  `*[_type == "movie" && slug.current == $slug][0] ${featuredMovieProjection}`,
);

export const featuredMovieFallbackQuery = defineQuery(
  `*[_type == "movie" && defined(slug.current)] | order(featured desc, featuredOrder asc, averageRating desc)[0] ${featuredMovieProjection}`,
);

export const genresQuery = defineQuery(
  `*[_type == "genre" && defined(slug.current)] | order(title asc) { _id, title, "slug": slug.current, description }`,
);

export const releaseYearsQuery = defineQuery(
  `array::unique(*[_type == "movie" && defined(slug.current) && defined(releaseYear)].releaseYear)`,
);

export const movieSlugsQuery = defineQuery(
  `*[_type == "movie" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt }`,
);

export const movieBySlugQuery = defineQuery(`*[_type == "movie" && slug.current == $slug][0]{
  ...${featuredMovieProjection},
  story,
  "cast": coalesce(cast, []),
  publishedAt,
  seoTitle,
  seoDescription
}`);
