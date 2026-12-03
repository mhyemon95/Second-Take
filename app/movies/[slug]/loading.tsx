export default function MovieDetailLoading() {
  return (
    <div className="container-page py-10" role="status" aria-live="polite">
      <span className="sr-only">Loading film details…</span>
      <div className="h-8 w-28 animate-pulse rounded bg-surface-muted" />
      <div className="mt-8 grid animate-pulse grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
        <div className="space-y-4 md:col-span-5">
          <div className="h-14 w-4/5 rounded bg-surface-muted" />
          <div className="h-4 w-44 rounded bg-surface-muted" />
          <div className="h-20 w-full rounded bg-surface-muted" />
        </div>
        <div className="aspect-[16/10] w-full rounded bg-surface-muted md:col-span-7" />
      </div>
      <div className="mt-12 h-64 animate-pulse rounded border border-line bg-surface" />
    </div>
  );
}
