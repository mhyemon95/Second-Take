import type { Metadata } from "next";
import Link from "next/link";
import { isSanityConfigured } from "@/sanity/env";
import { StudioClient } from "@/components/studio/StudioClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="container-page flex min-h-screen flex-col items-center justify-center py-16">
        <div className="w-full max-w-lg rounded-[4px] border border-line bg-surface p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            Sanity Studio
          </p>
          <h1 className="mt-2 font-serif text-4xl text-ink">Connect your Sanity project</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Sanity Studio is ready at <code className="rounded bg-surface-muted px-1.5 py-0.5 text-xs text-ink">/studio</code>,
            but <code className="rounded bg-surface-muted px-1.5 py-0.5 text-xs text-ink">NEXT_PUBLIC_SANITY_PROJECT_ID</code>{" "}
            is not set yet.
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-ink/90">
            <li>Copy <code className="rounded bg-surface-muted px-1 py-0.5 text-xs">.env.example</code> to <code className="rounded bg-surface-muted px-1 py-0.5 text-xs">.env.local</code>.</li>
            <li>Add your Sanity project ID and dataset (<code className="rounded bg-surface-muted px-1 py-0.5 text-xs">production</code>).</li>
            <li>Add <code className="rounded bg-surface-muted px-1 py-0.5 text-xs">http://localhost:3000</code> as a CORS origin in Sanity Manage.</li>
            <li>Restart the dev server and reload this page.</li>
          </ol>
          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex items-center rounded-[4px] bg-accent px-4 py-2 text-xs font-medium text-accent-contrast hover:bg-accent-hover"
            >
              Back to Second Take
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return <StudioClient />;
}
