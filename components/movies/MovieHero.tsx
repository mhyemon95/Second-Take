import Image from "next/image";
import { Film } from "lucide-react";
import type { MovieDetail } from "@/types/movie";
import { MovieMetadata } from "./MovieMetadata";

interface MovieHeroProps {
  movie: MovieDetail;
}

export function MovieHero({ movie }: MovieHeroProps) {
  const hero = movie.heroImage ?? movie.poster;

  return (
    <section className="grid grid-cols-1 items-start gap-8 pt-8 md:grid-cols-12 md:gap-12">
      <div className="space-y-4 md:col-span-5">
        <h1 className="font-serif text-5xl leading-[1.03] tracking-[-0.015em] text-ink sm:text-[58px]">
          {movie.title}
        </h1>

        <MovieMetadata
          releaseYear={movie.releaseYear}
          genres={movie.genres}
          runtime={movie.runtime}
          includeRuntime
          className="block text-[13px] text-muted"
        />

        {/* Mobile hero sits between metadata and synopsis per Figma Movie Detail (mobile) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted md:hidden">
          {hero ? (
            <Image
              src={hero.url}
              alt={hero.alt}
              fill
              priority
              sizes="100vw"
              placeholder={hero.lqip ? "blur" : "empty"}
              blurDataURL={hero.lqip}
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted">
              <Film aria-hidden="true" className="h-10 w-10" />
            </div>
          )}
        </div>

        {movie.synopsis ? (
          <p className="pt-1 text-[15px] leading-relaxed text-ink/90">{movie.synopsis}</p>
        ) : null}

        {movie.story.length > 0 ? (
          <div className="space-y-3 pt-2 text-sm leading-relaxed text-muted">
            {movie.story.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        ) : null}

        {(movie.director || movie.cast.length > 0) ? (
          <dl className="grid grid-cols-1 gap-2 border-t border-line pt-4 text-xs sm:grid-cols-2">
            {movie.director ? (
              <div>
                <dt className="text-muted">Director</dt>
                <dd className="mt-0.5 font-medium text-ink">{movie.director}</dd>
              </div>
            ) : null}
            {movie.cast.length > 0 ? (
              <div>
                <dt className="text-muted">Cast</dt>
                <dd className="mt-0.5 font-medium text-ink">{movie.cast.join(", ")}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
      </div>

      <div className="hidden md:col-span-7 md:block">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
          {hero ? (
            <Image
              src={hero.url}
              alt={hero.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 580px"
              placeholder={hero.lqip ? "blur" : "empty"}
              blurDataURL={hero.lqip}
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted">
              <Film aria-hidden="true" className="h-10 w-10" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
