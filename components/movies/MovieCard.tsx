import Link from "next/link";
import Image from "next/image";
import { Film, MoreVertical } from "lucide-react";
import type { MovieSummary } from "@/types/movie";
import { MovieMetadata } from "./MovieMetadata";
import { MovieRating } from "./MovieRating";
import { cn } from "@/lib/utils";

interface MovieCardProps {
  movie: MovieSummary;
  featured?: boolean;
  className?: string;
}

export function MovieCard({ movie, featured = false, className }: MovieCardProps) {
  const image = movie.poster ?? movie.heroImage;

  return (
    <Link
      href={`/movies/${movie.slug}`}
      className={cn(
        "group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
        className,
      )}
    >
      <article className="flex h-full flex-col">
        {/* Top ticket body */}
        <div
          className={cn(
            "notch-bottom relative flex-1 p-4 pb-5 transition-colors duration-150",
            featured
              ? "bg-accent text-accent-contrast group-hover:bg-accent-hover"
              : "border border-b-0 border-line bg-surface text-ink group-hover:border-line-strong",
          )}
        >
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <h3 className="truncate font-serif text-[22px] leading-tight tracking-[-0.01em]">{movie.title}</h3>
            <MovieRating
              rating={movie.averageRating}
              size="sm"
              tone={featured ? "inverted" : "accent"}
            />
          </div>

          <div
            className={cn(
              "relative aspect-[4/3] w-full overflow-hidden p-1.5",
              featured
                ? "border border-black/15 bg-black/10"
                : "border border-line/80 bg-surface-muted/50",
            )}
          >
            <div className="relative h-full w-full overflow-hidden bg-surface-muted">
              {image ? (
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                  placeholder={image.lqip ? "blur" : "empty"}
                  blurDataURL={image.lqip}
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-muted">
                  <Film aria-hidden="true" className="h-7 w-7" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Perforated ticket stub */}
        <div
          className={cn(
            "notch-top relative -mt-[1px] flex items-center justify-between gap-3 px-4 py-3.5 transition-colors duration-150",
            featured
              ? "border-t border-dashed border-accent-contrast/35 bg-accent text-accent-contrast group-hover:bg-accent-hover"
              : "border border-t border-dashed border-line bg-surface text-ink group-hover:border-line-strong",
          )}
        >
          <div className="min-w-0 space-y-1">
            <MovieMetadata
              releaseYear={movie.releaseYear}
              genres={movie.genres}
              runtime={movie.runtime}
              includeRuntime={featured}
              className={cn("block truncate", featured ? "text-accent-contrast/85" : "text-muted")}
            />
            <span
              className={cn(
                "block text-xs font-medium",
                featured
                  ? "text-accent-contrast underline underline-offset-4"
                  : "text-ink group-hover:text-accent",
              )}
            >
              {featured ? "Read review" : "View note"}
            </span>
          </div>

          <MoreVertical
            aria-hidden="true"
            className={cn(
              "h-4 w-4 shrink-0",
              featured ? "text-accent-contrast/75" : "text-muted/70",
            )}
          />
        </div>
      </article>
    </Link>
  );
}
