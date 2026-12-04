import type { CategoryRatings } from "@/types/movie";
import type { Review } from "@/types/review";
import { MovieRating } from "@/components/movies/MovieRating";
import { ReviewCard } from "./ReviewCard";

interface ReviewSectionProps {
  averageRating: number | null;
  reviewCount: number;
  categoryRatings: CategoryRatings;
  reviews: Review[];
}

export function ReviewSection({
  averageRating,
  reviewCount,
  categoryRatings,
  reviews,
}: ReviewSectionProps) {
  const scoredLabel =
    reviewCount === 0
      ? "No scored reviews yet"
      : reviewCount === 1
        ? "Based on 1 scored review"
        : `Based on ${reviewCount} scored reviews`;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="mt-12 scroll-mt-8 rounded-[4px] border border-line bg-surface p-6 sm:p-10"
    >
      <h2
        id="reviews-heading"
        className="border-b border-line pb-5 font-serif text-[32px] leading-tight text-ink"
      >
        Reviews
      </h2>

      <div className="grid grid-cols-1 gap-8 pt-7 md:grid-cols-12 md:gap-10">
        {/* Summary column */}
        <aside className="space-y-3 border-b border-line pb-6 md:col-span-4 md:border-b-0 md:border-r md:pb-0 md:pr-8">
          <MovieRating rating={averageRating} size="lg" />
          <p className="text-xs text-muted">{scoredLabel}</p>

          {reviewCount > 1 &&
          (categoryRatings.story !== null ||
            categoryRatings.performances !== null ||
            categoryRatings.visuals !== null) ? (
            <dl className="space-y-2 border-t border-line pt-4 text-xs text-muted">
              {categoryRatings.story !== null ? (
                <div className="flex items-center justify-between gap-2">
                  <dt>Story avg</dt>
                  <dd>
                    <MovieRating rating={categoryRatings.story} size="sm" />
                  </dd>
                </div>
              ) : null}
              {categoryRatings.performances !== null ? (
                <div className="flex items-center justify-between gap-2">
                  <dt>Performances avg</dt>
                  <dd>
                    <MovieRating rating={categoryRatings.performances} size="sm" />
                  </dd>
                </div>
              ) : null}
              {categoryRatings.visuals !== null ? (
                <div className="flex items-center justify-between gap-2">
                  <dt>Visuals avg</dt>
                  <dd>
                    <MovieRating rating={categoryRatings.visuals} size="sm" />
                  </dd>
                </div>
              ) : null}
            </dl>
          ) : null}
        </aside>

        {/* Review list */}
        <div className="space-y-10 divide-y divide-line md:col-span-8">
          {reviews.length === 0 ? (
            <p className="text-sm text-muted">
              No reviews have been published for this film yet. Check back soon or add one in Sanity Studio.
            </p>
          ) : (
            reviews.map((review, index) => (
              <div key={review._id} className={index > 0 ? "pt-8" : undefined}>
                <ReviewCard review={review} />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
