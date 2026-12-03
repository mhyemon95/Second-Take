import { LoadingState } from "@/components/ui/LoadingState";

export default function Loading() {
  return (
    <div className="container-page py-12">
      <div className="mb-12 grid animate-pulse grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
        <div className="space-y-4 md:col-span-5">
          <div className="h-3 w-24 rounded bg-surface-muted" />
          <div className="h-14 w-3/4 rounded bg-surface-muted" />
          <div className="h-4 w-48 rounded bg-surface-muted" />
          <div className="h-12 w-full rounded bg-surface-muted" />
          <div className="h-10 w-32 rounded bg-surface-muted" />
        </div>
        <div className="aspect-[16/10] w-full rounded bg-surface-muted md:col-span-7" />
      </div>
      <LoadingState />
    </div>
  );
}
