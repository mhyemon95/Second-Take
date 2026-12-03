"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Genre } from "@/types/movie";
import { DEFAULT_SORT, SORT_OPTIONS, updateSearch, type FilmQuery } from "@/lib/filters";
import { Select } from "@/components/ui/Select";

interface FilmFiltersProps {
  genres: Genre[];
  years: number[];
  active: FilmQuery;
}

export function FilmFilters({ genres, years, active }: FilmFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const apply = (updates: Record<string, string | null>) => {
    const qs = updateSearch(searchParams, { ...updates, page: null });
    startTransition(() => {
      router.replace(`${pathname}${qs}`, { scroll: false });
    });
  };

  const hasActiveFilter = Boolean(active.genre || active.year || active.sort !== DEFAULT_SORT);

  return (
    <div
      aria-busy={isPending}
      className="grid w-full grid-cols-2 items-end gap-3 md:flex md:w-auto md:flex-wrap"
    >
      <Select
        id="filter-genre"
        label="Genre"
        value={active.genre ?? ""}
        onChange={(e) => apply({ genre: e.target.value || null })}
        options={[
          { value: "", label: "All genres" },
          ...genres.map((g) => ({ value: g.slug, label: g.title })),
        ]}
      />

      <Select
        id="filter-year"
        label="Release year"
        value={active.year ? String(active.year) : ""}
        onChange={(e) => apply({ year: e.target.value || null })}
        options={[
          { value: "", label: "All years" },
          ...years.map((y) => ({ value: String(y), label: String(y) })),
        ]}
      />

      <Select
        id="filter-sort"
        label="Sort"
        value={active.sort}
        onChange={(e) => apply({ sort: e.target.value })}
        options={SORT_OPTIONS}
        className="col-span-2 md:col-span-1"
      />

      {hasActiveFilter ? (
        <button
          type="button"
          onClick={() => apply({ genre: null, year: null, sort: null })}
          className="col-span-2 h-9 justify-self-start rounded-[4px] px-2.5 text-xs font-medium text-accent transition-colors hover:bg-surface-muted/70 md:col-span-1 cursor-pointer"
        >
          Reset
        </button>
      ) : null}
    </div>
  );
}
