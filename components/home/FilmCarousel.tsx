"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { MovieSummary } from "@/types/movie";
import { MovieCard } from "@/components/movies/MovieCard";
import { cn } from "@/lib/utils";

interface FilmCarouselProps {
  movies: MovieSummary[];
  featuredSlug?: string | null;
}

export function FilmCarousel({ movies, featuredSlug }: FilmCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = movies.length;

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || count === 0) return;
      const wrapped = ((index % count) + count) % count;
      const card = track.children[wrapped] as HTMLElement | undefined;
      if (card) {
        track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
      }
      setActiveIndex(wrapped);
    },
    [count],
  );

  const handlePrev = useCallback(() => scrollToIndex(activeIndex - 1), [activeIndex, scrollToIndex]);
  const handleNext = useCallback(() => scrollToIndex(activeIndex + 1), [activeIndex, scrollToIndex]);

  // Auto-looping reel that pauses on hover/focus and respects prefers-reduced-motion.
  useEffect(() => {
    if (paused || count <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % count;
        const track = trackRef.current;
        const card = track?.children[next] as HTMLElement | undefined;
        if (track && card) {
          track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
        }
        return next;
      });
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || count === 0) return;
    const firstCard = track.children[0] as HTMLElement | undefined;
    if (!firstCard || firstCard.offsetWidth === 0) return;
    const step = firstCard.offsetWidth + 20;
    const idx = Math.round(track.scrollLeft / step);
    setActiveIndex(Math.min(count - 1, Math.max(0, idx)));
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Discover films"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          handlePrev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          handleNext();
        }
      }}
      className="relative focus-visible:outline-none"
    >
      <div className="relative flex items-center">
        {count > 1 ? (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous film"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-surface-muted md:absolute md:-left-12 md:z-10 md:inline-flex cursor-pointer"
          >
            <ChevronLeft aria-hidden="true" className="h-4 w-4" />
          </button>
        ) : null}

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="scrollbar-none flex w-full snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-1"
        >
          {movies.map((movie) => (
            <div
              key={movie._id}
              className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.5px)]"
            >
              <MovieCard movie={movie} featured={movie.slug === featuredSlug} />
            </div>
          ))}
        </div>

        {count > 1 ? (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next film"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-surface-muted md:absolute md:-right-12 md:z-10 md:inline-flex cursor-pointer"
          >
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* Indicator dots & mobile controls */}
      {count > 1 ? (
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Film slides">
            {movies.map((movie, index) => (
              <button
                key={movie._id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show ${movie.title}`}
                onClick={() => scrollToIndex(index)}
                className={cn(
                  "h-1 rounded-full transition-all cursor-pointer",
                  index === activeIndex ? "w-5 bg-accent" : "w-1.5 bg-line-strong hover:bg-muted",
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous film"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-line bg-surface text-ink"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next film"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-line bg-surface text-ink"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
