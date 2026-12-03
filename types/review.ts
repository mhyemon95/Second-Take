import type { ImageAsset } from "./movie";

export interface Review {
  _id: string;
  title: string;
  slug: string;
  movieSlug: string;
  reviewerName: string;
  reviewerAvatar: ImageAsset | null;
  reviewExcerpt: string;
  /** Paragraphs of the review body (plain text). */
  reviewBody: string[];
  /** Paragraphs hidden behind the spoiler toggle. Empty when there are no spoilers. */
  spoilerContent: string[];
  storyRating: number;
  performancesRating: number;
  visualsRating: number;
  overallRating: number;
  publishedAt: string;
  featured: boolean;
}
