import Link from "next/link";

interface FooterProps {
  siteTitle: string;
  description: string;
  isDemoData: boolean;
}

export function Footer({ siteTitle, description, isDemoData }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-line bg-bg">
      <div className="container-page flex flex-col justify-between gap-6 py-10 sm:flex-row sm:items-end">
        <div className="max-w-md space-y-2">
          <Link href="/" className="font-serif text-2xl leading-none text-ink">
            {siteTitle}
          </Link>
          {description ? <p className="text-xs leading-relaxed text-muted">{description}</p> : null}
        </div>

        <div className="flex flex-col items-start gap-2 text-xs text-muted sm:items-end">
          <div className="flex items-center gap-5">
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <Link href="/movies" className="transition-colors hover:text-ink">
              Films
            </Link>
            <Link href="/studio" className="transition-colors hover:text-ink">
              Studio
            </Link>
          </div>
          <p className="text-[11px] text-muted/80">
            © {new Date().getFullYear()} {siteTitle}
            {isDemoData ? " · Demo content (connect Sanity via .env)" : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}
