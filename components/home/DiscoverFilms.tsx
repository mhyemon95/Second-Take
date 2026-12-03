import { Suspense } from "react";
import Link from "next/link";
import type { Genre, HomepageLayout, PaginatedMovies } from "@/types/movie";
import type { FilmQuery } from "@/lib/filters";
import { FilmFilters } from "./FilmFilters";
import { FilmCarousel } from "./FilmCarousel";
import { FilmList } from "./FilmList";
import { MovieCard } from "@/components/movies/MovieCard";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";

interface DiscoverFilmsProps {
  title?: string;
  layout: HomepageLayout;
  movies: PaginatedMovies;
  genres: Genre[];
  years: number[];
  activeQuery: FilmQuery;
  featuredSlug?: string | null;
  resetHref?: string;
}

export function DiscoverFilms({
  title = "Discover films",
  layout,
  movies,
  genres,
  years,
  activeQuery,
  featuredSlug,
  resetHref = "/",
}: DiscoverFilmsProps) {
  return (
    <section aria-labelledby="discover-films-heading" className="border-t border-line pt-10 md:pt-12">
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <h2
            id="discover-films-heading"
            className="font-serif text-[32px] leading-tight tracking-[-0.01em] text-ink sm:text-[36px]"
          >
            {title}
          </h2>
          {layout === "slider" ? (
            <p className="mt-1 text-xs text-muted">
              <span className="hidden md:inline">Auto-looping reel · Hover to pause</span>
              <span className="md:hidden">Auto-looping reel · Use arrows to step</span>
            </p>
          ) : null}
        </div>

        <Suspense fallback={null}>
          <FilmFilters genres={genres} years={years} active={activeQuery} />
        </Suspense>
      </div>

      {movies.items.length === 0 ? (
        <EmptyState
          title="No films match those filters"
          description="Try clearing a genre or release year filter to see more from the archive."
          action={
            <Link
              href={resetHref}
              className="inline-flex items-center rounded-[4px] border border-line bg-bg px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong"
            >
              Clear all filters
            </Link>
          }
        />
      ) : layout === "list" ? (
        <FilmList movies={movies.items} />
      ) : layout === "slider" ? (
        <FilmCarousel movies={movies.items} featuredSlug={featuredSlug} />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {movies.items.map((movie) => (
            <MovieCard key={movie._id} movie={movie} featured={movie.slug === featuredSlug} />
          ))}
        </div>
      )}

      <Suspense fallback={null}>
        <Pagination
          page={movies.page}
          totalPages={movies.totalPages}
          total={movies.total}
          pageSize={movies.pageSize}
        />
      </Suspense>
    </section>
  );
}
