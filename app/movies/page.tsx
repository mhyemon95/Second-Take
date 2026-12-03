import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { DiscoverFilms } from "@/components/home/DiscoverFilms";
import { getFeaturedMovie, getGenres, getMovies, getReleaseYears, getSiteSettings } from "@/lib/data";
import { parseFilmQuery, parseLayout, type SearchParams } from "@/lib/filters";

export const metadata: Metadata = {
  title: "Films",
  description: "Browse every reviewed film in the Second Take archive by genre, release year, or rating.",
};

interface MoviesPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const params = await searchParams;
  const settings = await getSiteSettings();
  const query = parseFilmQuery(params);
  const layout = parseLayout(params, settings.homepageLayout === "list" ? "list" : "grid");

  const [featured, movies, genres, years] = await Promise.all([
    getFeaturedMovie(settings.featuredMovieSlug),
    getMovies(query),
    getGenres(),
    getReleaseYears(),
  ]);

  return (
    <SiteShell>
      <div className="pt-4">
        <DiscoverFilms
          title="All films"
          layout={layout}
          movies={movies}
          genres={genres}
          years={years}
          activeQuery={query}
          featuredSlug={featured?.slug ?? null}
          resetHref="/movies"
        />
      </div>
    </SiteShell>
  );
}
