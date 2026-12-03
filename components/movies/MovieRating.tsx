import { useId } from "react";
import { cn, toHalfStars } from "@/lib/utils";

interface MovieRatingProps {
  rating: number | null | undefined;
  size?: "sm" | "md" | "lg";
  tone?: "accent" | "inverted";
  showUnrated?: boolean;
  className?: string;
}

const starSizes = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

const STAR_PATH =
  "M12 2.4l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.28l-5.84 3.08 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z";

export function MovieRating({
  rating,
  size = "sm",
  tone = "accent",
  showUnrated = true,
  className,
}: MovieRatingProps) {
  const uid = useId();
  const value = toHalfStars(rating);

  if (value === null) {
    if (!showUnrated) return null;
    return (
      <span
        className={cn(
          "text-xs",
          tone === "inverted" ? "text-accent-contrast/75" : "text-muted",
          className,
        )}
      >
        Unrated
      </span>
    );
  }

  const filledClass = tone === "inverted" ? "text-accent-contrast" : "text-accent";
  const emptyClass = tone === "inverted" ? "text-accent-contrast/35" : "text-star-empty";

  return (
    <span
      role="img"
      aria-label={`${value} out of 5 stars`}
      className={cn("inline-flex shrink-0 items-center gap-0.5", className)}
    >
      {[1, 2, 3, 4, 5].map((index) => {
        const diff = value - (index - 1);
        const state = diff >= 1 ? "full" : diff >= 0.5 ? "half" : "empty";
        const clipId = `${uid}-half-${index}`;

        return (
          <svg
            key={index}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={cn(starSizes[size], "shrink-0")}
          >
            {state === "full" && <path d={STAR_PATH} className={filledClass} fill="currentColor" />}
            {state === "empty" && <path d={STAR_PATH} className={emptyClass} fill="currentColor" />}
            {state === "half" && (
              <>
                <defs>
                  <clipPath id={clipId}>
                    <rect x="0" y="0" width="12" height="24" />
                  </clipPath>
                </defs>
                <path d={STAR_PATH} className={emptyClass} fill="currentColor" />
                <path d={STAR_PATH} className={filledClass} fill="currentColor" clipPath={`url(#${clipId})`} />
              </>
            )}
          </svg>
        );
      })}
    </span>
  );
}
