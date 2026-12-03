"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[second-take] Unhandled page error:", error);
  }, [error]);

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
        Something went wrong
      </p>
      <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
        We couldn&apos;t load this page
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        An unexpected error occurred while fetching content. You can try again below.
      </p>
      <div className="mt-6">
        <Button variant="primary" onClick={reset}>
          Try again
        </Button>
      </div>
    </div>
  );
}
