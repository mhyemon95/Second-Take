/**
 * Seeds a real Sanity dataset with the demo genres, movies (with images), reviews, and site settings.
 * Skips any genre, movie, or review whose slug already exists in the dataset (no duplicates).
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
      "Add an Editor-level Sanity token to .env.local and run:\n" +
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

async function fetchExistingBySlug(type: string): Promise<Map<string, string>> {
  const docs = await client.fetch<Array<{ _id: string; slug: string }>>(
    `*[_type == $type && defined(slug.current)]{ _id, "slug": slug.current }`,
    { type },
  );
  return new Map(docs.map((d) => [d.slug, d._id]));
}

async function run() {
  console.log(`Seeding Sanity project "${projectId}" (dataset: ${dataset})...`);

  // 1. Genres
  const existingGenres = await fetchExistingBySlug("genre");
  const genreIds = new Map<string, string>(existingGenres);
  let createdGenres = 0;

  for (const genre of seedGenres) {
    if (genreIds.has(genre.slug)) continue;
    const id = `genre-${genre.slug}`;
    await client.createOrReplace({
      _id: id,
      _type: "genre",
      title: genre.title,
      slug: { _type: "slug", current: genre.slug },
      description: genre.description,
    });
    genreIds.set(genre.slug, id);
    createdGenres++;
  }
  console.log(`  ✓ Genres: ${createdGenres} added (${existingGenres.size} already existed)`);

  // 2. Movies + image assets
  const existingMovies = await fetchExistingBySlug("movie");
  const movieIds = new Map<string, string>(existingMovies);
  let createdMovies = 0;

  for (const movie of seedMovies) {
    if (movieIds.has(movie.slug)) continue;
    const id = `movie-${movie.slug}`;
    const assetId = await uploadImage(movie.image);
    const imageField = assetId
      ? {
          _type: "image",
          alt: movie.imageAlt,
          asset: { _type: "reference", _ref: assetId },
        }
      : undefined;

    await client.createOrReplace({
      _id: id,
      _type: "movie",
      title: movie.title,
      slug: { _type: "slug", current: movie.slug },
      poster: imageField,
      heroImage: imageField,
      releaseYear: movie.releaseYear,
      genres: movie.genres
        .map((g, idx) => {
          const ref = genreIds.get(g);
          return ref ? { _key: `${g}-${idx}`, _type: "reference", _ref: ref } : null;
        })
        .filter((x): x is { _key: string; _type: string; _ref: string } => Boolean(x)),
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
    movieIds.set(movie.slug, id);
    createdMovies++;
  }
  console.log(`  ✓ Movies: ${createdMovies} added (${existingMovies.size} already existed)`);

  // 3. Reviews
  const existingReviews = await fetchExistingBySlug("review");
  let createdReviews = 0;

  for (const review of seedReviews) {
    if (existingReviews.has(review.slug)) continue;
    const movieRef = movieIds.get(review.movie);
    if (!movieRef) continue;
    await client.createOrReplace({
      _id: `review-${review.slug}`,
      _type: "review",
      title: review.title,
      slug: { _type: "slug", current: review.slug },
      movie: { _type: "reference", _ref: movieRef },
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
    createdReviews++;
  }
  console.log(`  ✓ Reviews: ${createdReviews} added (${existingReviews.size} already existed)`);

  // 4. Site Settings singleton (only create if none exists)
  const existingSettings = await client.fetch<string | null>(`*[_type == "siteSettings"][0]._id`);
  if (!existingSettings) {
    const featuredRef = movieIds.get(seedSettings.featuredMovie);
    await client.createOrReplace({
      _id: "siteSettings",
      _type: "siteSettings",
      siteTitle: seedSettings.siteTitle,
      homepageLayout: seedSettings.homepageLayout,
      featuredMovie: featuredRef ? { _type: "reference", _ref: featuredRef } : undefined,
      themePreference: seedSettings.themePreference,
      footerDescription: seedSettings.footerDescription,
    });
    console.log("  ✓ siteSettings created");
  } else {
    console.log("  ✓ siteSettings already exists (kept your settings)");
  }

  console.log("Done! Reload /studio and http://localhost:3000 to see all films.");
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
