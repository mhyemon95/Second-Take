import { SiteShell } from "@/components/layout/SiteShell";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">404</p>
        <h1 className="mt-3 font-serif text-5xl text-ink">Film not found</h1>
        <p className="mt-3 max-w-md text-sm text-muted">
          The page or film you&apos;re looking for doesn&apos;t exist in the archive — or may have been moved.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <LinkButton href="/" variant="primary">
            Back to home
          </LinkButton>
          <LinkButton href="/movies" variant="outline">
            Browse all films
          </LinkButton>
        </div>
      </div>
    </SiteShell>
  );
}
