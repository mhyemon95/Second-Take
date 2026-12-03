"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { updateSearch } from "@/lib/filters";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
}

function getPageNumbers(current: number, total: number): Array<number | "ellipsis"> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: Array<number | "ellipsis"> = [1];
  if (current > 3) pages.push("ellipsis");
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (current < total - 2) pages.push("ellipsis");
  pages.push(total);
  return pages;
}

export function Pagination({ page, totalPages, total, pageSize }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (total === 0) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  const hrefFor = (target: number) => `${pathname}${updateSearch(searchParams, { page: String(target) })}`;
  const pages = getPageNumbers(page, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center"
    >
      <p className="text-xs text-muted">
        Showing {start}–{end} of {total} {total === 1 ? "film" : "films"}
      </p>

      {totalPages > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {page > 1 ? (
            <Link
              href={hrefFor(page - 1)}
              scroll={false}
              className="inline-flex h-8 items-center gap-1.5 rounded-[4px] border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-muted/60"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              Previous
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex h-8 items-center gap-1.5 rounded-[4px] border border-line bg-surface-muted/70 px-3 text-xs font-medium text-muted opacity-70"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              Previous
            </span>
          )}

          {pages.map((p, idx) =>
            p === "ellipsis" ? (
              <span key={`e-${idx}`} className="px-1.5 text-xs text-muted" aria-hidden="true">
                …
              </span>
            ) : (
              <Link
                key={p}
                href={hrefFor(p)}
                scroll={false}
                aria-current={p === page ? "page" : undefined}
                className={cn(
                  "inline-flex h-8 min-w-8 items-center justify-center rounded-[4px] border px-2 text-xs font-medium transition-colors",
                  p === page
                    ? "border-accent bg-accent text-accent-contrast"
                    : "border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-muted/60",
                )}
              >
                {p}
              </Link>
            ),
          )}

          {page < totalPages ? (
            <Link
              href={hrefFor(page + 1)}
              scroll={false}
              className="inline-flex h-8 items-center gap-1.5 rounded-[4px] border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-muted/60"
            >
              Next
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex h-8 items-center gap-1.5 rounded-[4px] border border-line bg-surface-muted/70 px-3 text-xs font-medium text-muted opacity-70"
            >
              Next
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      )}
    </nav>
  );
}
