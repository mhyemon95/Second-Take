import type { HomepageLayout } from "@/types/movie";

export const SORT_OPTIONS = [
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]["value"];

export const DEFAULT_SORT: SortOption = "rating";

/** Films per page (all layouts, matching the design's "Showing 1–6 of N films"). */
export const PAGE_SIZE = 6;

export const HOMEPAGE_LAYOUTS: HomepageLayout[] = ["slider", "grid", "list"];

export interface FilmQuery {
  genre: string | null;
  year: number | null;
  sort: SortOption;
  page: number;
}

export type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function isSort(value: string | undefined): value is SortOption {
  return SORT_OPTIONS.some((o) => o.value === value);
}

/** Parse and sanitise listing query params coming from the URL. */
export function parseFilmQuery(params: SearchParams): FilmQuery {
  const genreRaw = first(params.genre)?.trim();
  const genre = genreRaw && /^[a-z0-9-]+$/.test(genreRaw) ? genreRaw : null;

  const yearNum = Number(first(params.year));
  const year = Number.isInteger(yearNum) && yearNum > 1880 && yearNum < 2200 ? yearNum : null;

  const sortRaw = first(params.sort);
  const sort = isSort(sortRaw) ? sortRaw : DEFAULT_SORT;

  const pageNum = Number(first(params.page));
  const page = Number.isInteger(pageNum) && pageNum > 0 ? pageNum : 1;

  return { genre, year, sort, page };
}

export function parseLayout(params: SearchParams, fallback: HomepageLayout): HomepageLayout {
  const value = first(params.layout);
  return HOMEPAGE_LAYOUTS.find((l) => l === value) ?? fallback;
}

/**
 * Returns a new query string with the given updates applied.
 * `null` removes a key. Default values are stripped to keep URLs clean.
 */
export function updateSearch(current: URLSearchParams | string, updates: Record<string, string | null>): string {
  const next = new URLSearchParams(current);
  for (const [key, value] of Object.entries(updates)) {
    if (value === null || value === "") next.delete(key);
    else next.set(key, value);
  }
  if (next.get("sort") === DEFAULT_SORT) next.delete("sort");
  if (next.get("page") === "1") next.delete("page");
  const qs = next.toString();
  return qs ? `?${qs}` : "";
}
