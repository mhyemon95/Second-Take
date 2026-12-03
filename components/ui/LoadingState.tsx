export function LoadingState({ label = "Loading films…" }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="py-12">
      <span className="sr-only">{label}</span>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="animate-pulse rounded-[4px] border border-line bg-surface p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="h-5 w-36 rounded bg-surface-muted" />
              <div className="h-3.5 w-16 rounded bg-surface-muted" />
            </div>
            <div className="aspect-[4/3] w-full rounded-[2px] bg-surface-muted" />
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
              <div className="space-y-1.5">
                <div className="h-3 w-24 rounded bg-surface-muted" />
                <div className="h-3 w-16 rounded bg-surface-muted" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
