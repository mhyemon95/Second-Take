/**
 * Seeds a real Sanity dataset with the demo genres, movies (with images), reviews, and site settings.
 *
 * Usage:
 *   1. Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and SANITY_API_WRITE_TOKEN in .env.local
 *   2. Run: npx tsx --env-file=.env.local scripts/seed-sanity.ts
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "next-sanity";
import { seedGenres, seedMovies, seedReviews, seedSettings } from "../sanity/seed/data";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN.\n" +
      "Copy .env.example to .env.local, add an Editor-level Sanity token, and run:\n" +
      "  npx tsx --env-file=.env.local scripts/seed-sanity.ts",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-01-01",
  token,
  useCdn: false,
});

async function uploadImage(fileName: string) {
  const filePath = path.join(process.cwd(), "public", "demo", fileName);
  if (!fs.existsSync(filePath)) return null;
  const stream = fs.createReadStream(filePath);
  const asset = await client.assets.upload("image", stream, { filename: fileName });
  return asset._id;
}

async function run() {
  console.log(`Seeding Sanity project "${projectId}" (dataset: ${dataset})...`);

  // 1. Genres
  for (const genre of seedGenres) {
    await client.createOrReplace({
      _id: `genre-${genre.slug}`,
      _type: "genre",
      title: genre.title,
      slug: { _type: "slug", current: genre.slug },
      description: genre.description,
    });
  }
  console.log(`  ✓ ${seedGenres.length} genres`);

  // 2. Movies + image assets
  for (const movie of seedMovies) {
    const assetId = await uploadImage(movie.image);
    const imageField = assetId
      ? {
          _type: "image",
          alt: movie.imageAlt,
          asset: { _type: "reference", _ref: assetId },
        }
      : undefined;

    await client.createOrReplace({
      _id: `movie-${movie.slug}`,
      _type: "movie",
      title: movie.title,
      slug: { _type: "slug", current: movie.slug },
      poster: imageField,
      heroImage: imageField,
      releaseYear: movie.releaseYear,
      genres: movie.genres.map((g, idx) => ({
        _key: `${g}-${idx}`,
        _type: "reference",
        _ref: `genre-${g}`,
      })),
      runtime: movie.runtime,
      synopsis: movie.synopsis,
      story: movie.story.join("\n\n"),
      director: movie.director,
      cast: movie.cast,
      averageRating: movie.averageRating ?? undefined,
      featured: movie.featured,
      featuredOrder: movie.featuredOrder,
      publishedAt: movie.publishedAt,
    });
  }
  console.log(`  ✓ ${seedMovies.length} movies`);

  // 3. Reviews
  for (const review of seedReviews) {
    await client.createOrReplace({
      _id: `review-${review.slug}`,
      _type: "review",
      title: review.title,
      slug: { _type: "slug", current: review.slug },
      movie: { _type: "reference", _ref: `movie-${review.movie}` },
      reviewerName: review.reviewerName,
      reviewExcerpt: review.reviewExcerpt,
      reviewBody: review.reviewBody.join("\n\n"),
      spoilerContent: review.spoilerContent?.join("\n\n"),
      storyRating: review.storyRating,
      performancesRating: review.performancesRating,
      visualsRating: review.visualsRating,
      overallRating: review.overallRating,
      publishedAt: review.publishedAt,
      featured: review.featured ?? false,
    });
  }
  console.log(`  ✓ ${seedReviews.length} reviews`);

  // 4. Site Settings singleton
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    siteTitle: seedSettings.siteTitle,
    homepageLayout: seedSettings.homepageLayout,
    featuredMovie: { _type: "reference", _ref: `movie-${seedSettings.featuredMovie}` },
    themePreference: seedSettings.themePreference,
    footerDescription: seedSettings.footerDescription,
  });
  console.log("  ✓ siteSettings");

  console.log("Done! Open /studio to view and edit your content.");
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
