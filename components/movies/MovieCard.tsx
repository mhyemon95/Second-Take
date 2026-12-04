import Link from "next/link";
import Image from "next/image";
import { Film } from "lucide-react";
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
      <article className="flex h-full flex-col gap-1">
        {/* Top ticket body — clipped 45° bottom corners leave the diagonal notch open, matching Figma */}
        <div
          className={cn(
            "notch-bottom flex flex-1 flex-col border p-4 pb-5 transition-colors duration-150",
            featured
              ? "border-accent bg-accent text-accent-contrast group-hover:border-accent-hover group-hover:bg-accent-hover"
              : "border-line bg-[#fffcf6] text-ink group-hover:border-line-strong dark:bg-surface",
          )}
        >
          <div className="mb-3.5 flex items-baseline justify-between gap-2">
            <h3 className="truncate font-serif text-[22px] leading-tight tracking-[-0.01em]">
              {movie.title}
            </h3>
            <MovieRating
              rating={movie.averageRating}
              size="sm"
              tone={featured ? "inverted" : "accent"}
            />
          </div>

          <div
            className={cn(
              "relative aspect-[4/3] w-full overflow-hidden border p-2",
              featured
                ? "border-black/15 bg-black/15"
                : "border-line bg-[#efeae0] dark:bg-surface-muted",
            )}
          >
            <div className="relative h-full w-full overflow-hidden bg-surface-muted">
              {image ? (
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 352px"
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

        {/* Bottom ticket stub — separate box with clean 4px gap and open 45° top notches */}
        <div
          className={cn(
            "notch-top flex items-center justify-between gap-3 border px-4 py-3.5 transition-colors duration-150",
            featured
              ? "border-accent bg-accent text-accent-contrast group-hover:border-accent-hover group-hover:bg-accent-hover"
              : "border-line bg-[#fffcf6] text-ink group-hover:border-line-strong dark:bg-surface",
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

          <span aria-hidden="true" className="flex shrink-0 flex-col gap-[3px] pr-0.5">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className={cn(
                  "h-[2.5px] w-[2.5px] rounded-full",
                  featured ? "bg-accent-contrast/75" : "bg-muted/60",
                )}
              />
            ))}
          </span>
        </div>
      </article>
    </Link>
  );
}
