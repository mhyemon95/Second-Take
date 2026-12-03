import Image from "next/image";
import type { Review } from "@/types/review";
import { MovieRating } from "@/components/movies/MovieRating";
import { SpoilerToggle } from "./SpoilerToggle";
import { formatDate } from "@/lib/utils";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const published = formatDate(review.publishedAt);

  return (
    <article className="space-y-4">
      <header className="space-y-1">
        <div className="flex items-center gap-2.5">
          {review.reviewerAvatar ? (
            <Image
              src={review.reviewerAvatar.url}
              alt={review.reviewerAvatar.alt}
              width={24}
              height={24}
              className="h-6 w-6 rounded-full object-cover"
            />
          ) : null}
          <span className="text-xs font-medium text-accent">{review.reviewerName}</span>
          {published ? <span className="text-xs text-muted">· {published}</span> : null}
        </div>
        <h3 className="font-serif text-[26px] leading-snug text-ink">{review.title}</h3>
      </header>

      <div className="flex flex-col gap-2.5 border-y border-line py-3.5 text-xs text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
        <div className="inline-flex items-center gap-2">
          <span>Story</span>
          <MovieRating rating={review.storyRating} size="sm" />
        </div>
        <div className="inline-flex items-center gap-2">
          <span>Performances</span>
          <MovieRating rating={review.performancesRating} size="sm" />
        </div>
        <div className="inline-flex items-center gap-2">
          <span>Visuals</span>
          <MovieRating rating={review.visualsRating} size="sm" />
        </div>
      </div>

      <div className="space-y-3 text-[15px] leading-relaxed text-ink/90">
        {review.reviewBody.length > 0 ? (
          review.reviewBody.map((paragraph, i) => <p key={i}>{paragraph}</p>)
        ) : review.reviewExcerpt ? (
          <p>{review.reviewExcerpt}</p>
        ) : null}
      </div>

      <SpoilerToggle paragraphs={review.spoilerContent} />
    </article>
  );
}
