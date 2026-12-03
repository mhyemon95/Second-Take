import { SiteShell } from "@/components/layout/SiteShell";
import { EditorsPick } from "@/components/home/EditorsPick";
import { DiscoverFilms } from "@/components/home/DiscoverFilms";
import { getFeaturedMovie, getGenres, getMovies, getReleaseYears, getSiteSettings } from "@/lib/data";
import { parseFilmQuery, parseLayout, type SearchParams } from "@/lib/filters";

interface HomePageProps {
  searchParams: Promise<SearchParams>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const settings = await getSiteSettings();
  const query = parseFilmQuery(params);
  const layout = parseLayout(params, settings.homepageLayout);

  const [featured, movies, genres, years] = await Promise.all([
    getFeaturedMovie(settings.featuredMovieSlug),
    getMovies(query),
    getGenres(),
    getReleaseYears(),
  ]);

  return (
    <SiteShell>
      {featured ? <EditorsPick movie={featured} /> : null}

      <DiscoverFilms
        layout={layout}
        movies={movies}
        genres={genres}
        years={years}
        activeQuery={query}
        featuredSlug={featured?.slug ?? null}
        resetHref={params.layout ? `/?layout=${layout}` : "/"}
      />
    </SiteShell>
  );
}
