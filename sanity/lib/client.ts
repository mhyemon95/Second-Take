import "server-only";
import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId, REVALIDATE_SECONDS } from "../env";

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false, // Next.js data cache + tag revalidation handles caching.
      perspective: "published",
      token: process.env.SANITY_API_READ_TOKEN || undefined,
    })
  : null;

/** Cache tags. The /api/revalidate webhook invalidates tags by document type. */
export type CacheTag = "movie" | "review" | "genre" | "siteSettings";

export async function sanityFetch<T>(query: string, params: QueryParams, tags: CacheTag[]): Promise<T> {
  if (!client) throw new Error("Sanity is not configured. Set NEXT_PUBLIC_SANITY_PROJECT_ID.");
  return client.fetch<T>(query, params, {
    next: { revalidate: REVALIDATE_SECONDS, tags },
  });
}
