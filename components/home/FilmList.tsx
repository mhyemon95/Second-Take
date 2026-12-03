import type { MovieSummary } from "@/types/movie";
import { FilmRow } from "./FilmRow";

interface FilmListProps {
  movies: MovieSummary[];
}

export function FilmList({ movies }: FilmListProps) {
  return (
    <ul className="divide-y-0">
      {movies.map((movie) => (
        <FilmRow key={movie._id} movie={movie} />
      ))}
    </ul>
  );
}
