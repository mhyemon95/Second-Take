import Image from "next/image";
import { Film } from "lucide-react";
import type { FeaturedMovie } from "@/types/movie";
import { LinkButton } from "@/components/ui/Button";
import { MovieMetadata } from "@/components/movies/MovieMetadata";
import { MovieRating } from "@/components/movies/MovieRating";

interface EditorsPickProps {
  movie: FeaturedMovie;
}

export function EditorsPick({ movie }: EditorsPickProps) {
  const hero = movie.heroImage ?? movie.poster;

  return (
    <section aria-labelledby="editors-pick-heading" className="pb-12 pt-10 md:pb-14 md:pt-12">
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-12">
        <div className="space-y-4 md:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            Editor&apos;s Pick
          </p>

          <h1
            id="editors-pick-heading"
            className="font-serif text-5xl leading-[1.02] tracking-[-0.015em] text-ink sm:text-[62px]"
          >
            {movie.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <MovieMetadata
              releaseYear={movie.releaseYear}
              genres={movie.genres}
              runtime={movie.runtime}
              includeRuntime
              className="text-[13px] text-muted"
            />
            <span aria-hidden="true" className="h-3.5 w-px bg-line-strong" />
            <MovieRating rating={movie.averageRating} size="sm" />
          </div>

          {/* Mobile still sits between metadata and synopsis per Figma Home (mobile) */}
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
            <p className="max-w-md pt-1 text-[15px] leading-relaxed text-ink/90">{movie.synopsis}</p>
          ) : null}

          <div className="pt-2">
            <LinkButton
              href={`/movies/${movie.slug}#reviews`}
              variant="primary"
              size="md"
              className="w-full md:w-auto"
            >
              Read reviews
            </LinkButton>
          </div>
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
      </div>
    </section>
  );
}
