import { defineQuery } from "next-sanity";
import { imageProjection } from "./movies";

export const reviewsByMovieQuery = defineQuery(`*[_type == "review" && movie->slug.current == $slug]
  | order(featured desc, publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    "movieSlug": movie->slug.current,
    reviewerName,
    reviewerAvatar ${imageProjection},
    reviewExcerpt,
    reviewBody,
    spoilerContent,
    storyRating,
    performancesRating,
    visualsRating,
    overallRating,
    publishedAt,
    "featured": coalesce(featured, false)
  }`);
