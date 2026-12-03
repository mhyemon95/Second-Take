import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { LinkButton } from "@/components/ui/Button";
import { MovieHero } from "@/components/movies/MovieHero";
import { ReviewSection } from "@/components/reviews/ReviewSection";
import { getMovieBySlug, getReviewsByMovie } from "@/lib/data";

interface MoviePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  const { slug } = await params;
  const movie = await getMovieBySlug(slug);
  if (!movie) {
    return { title: "Film not found" };
  }

  const title = movie.seoTitle || `${movie.title} (${movie.releaseYear})`;
  const description = movie.seoDescription || movie.synopsis;
  const ogImage = movie.heroImage ?? movie.poster;

  return {
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
      images: ogImage ? [{ url: ogImage.url, alt: ogImage.alt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage.url] : undefined,
    },
  };
}

export default async function MovieDetailPage({ params }: MoviePageProps) {
  const { slug } = await params;
  const [movie, reviews] = await Promise.all([getMovieBySlug(slug), getReviewsByMovie(slug)]);

  if (!movie) notFound();

  return (
    <SiteShell>
      <div className="pt-8">
        <LinkButton href="/movies" variant="outline" size="sm">
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          Back to films
        </LinkButton>

        <MovieHero movie={movie} />

        <ReviewSection
          averageRating={movie.averageRating}
          reviewCount={movie.reviewCount}
          categoryRatings={movie.categoryRatings}
          reviews={reviews}
        />
      </div>
    </SiteShell>
  );
}
