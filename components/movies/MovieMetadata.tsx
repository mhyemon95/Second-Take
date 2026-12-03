import { cn, formatRuntime, genreLabel } from "@/lib/utils";
import type { Genre } from "@/types/movie";

interface MovieMetadataProps {
  releaseYear: number;
  genres: Genre[];
  runtime?: number | null;
  includeRuntime?: boolean;
  className?: string;
}

export function MovieMetadata({
  releaseYear,
  genres,
  runtime,
  includeRuntime = false,
  className,
}: MovieMetadataProps) {
  const parts: string[] = [];
  if (releaseYear > 0) parts.push(String(releaseYear));
  const genreText = genreLabel(genres);
  if (genreText) parts.push(genreText);
  if (includeRuntime) {
    const rt = formatRuntime(runtime);
    if (rt) parts.push(rt);
  }

  return <span className={cn("text-xs", className)}>{parts.join(" · ")}</span>;
}
