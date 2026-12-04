import Link from "next/link";
import Image from "next/image";
import type { ImageAsset } from "@/types/movie";

interface HeaderProps {
  siteTitle: string;
  logo: ImageAsset | null;
}

export function Header({ siteTitle, logo }: HeaderProps) {
  return (
    <header className="border-b border-line bg-bg">
      <div className="container-page flex h-[73px] items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-serif text-[26px] leading-[32px] tracking-[-0.65px] text-ink transition-opacity hover:opacity-80"
        >
          {logo ? (
            <Image src={logo.url} alt={logo.alt} width={28} height={28} className="h-7 w-auto object-contain" />
          ) : null}
          <span>{siteTitle}</span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-6">
          <Link
            href="/movies"
            className="text-[13px] font-medium text-ink transition-colors hover:text-accent"
          >
            Films
          </Link>
        </nav>
      </div>
    </header>
  );
}
