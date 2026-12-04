import Link from "next/link";
import Image from "next/image";
import { Film } from "lucide-react";
import type { MovieSummary } from "@/types/movie";
import { MovieMetadata } from "@/components/movies/MovieMetadata";
import { MovieRating } from "@/components/movies/MovieRating";

interface FilmRowProps {
  movie: MovieSummary;
}

export function FilmRow({ movie }: FilmRowProps) {
  const thumb = movie.poster ?? movie.heroImage;

  return (
    <li className="border-b border-line first:border-t">
      <Link
        href={`/movies/${movie.slug}`}
        className="group -mx-2 flex w-[calc(100%+1rem)] cursor-pointer items-center justify-between gap-4 px-2 py-4 transition-colors hover:bg-surface/70"
      >
        <div className="flex min-w-0 items-center gap-4 sm:gap-5">
          <div className="relative h-14 w-[88px] shrink-0 overflow-hidden bg-surface-muted">
            {thumb ? (
              <Image
                src={thumb.url}
                alt={thumb.alt}
                fill
                sizes="88px"
                placeholder={thumb.lqip ? "blur" : "empty"}
                blurDataURL={thumb.lqip}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted">
                <Film aria-hidden="true" className="h-4 w-4" />
              </div>
            )}
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-serif text-[22px] leading-snug text-ink transition-colors group-hover:text-accent">
              {movie.title}
            </h3>
            <MovieMetadata
              releaseYear={movie.releaseYear}
              genres={movie.genres}
              className="mt-0.5 block text-muted"
            />
          </div>
        </div>

        <div className="shrink-0 pl-2">
          <MovieRating rating={movie.averageRating} size="sm" />
        </div>
      </Link>
    </li>
  );
}
