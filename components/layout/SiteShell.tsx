import type { ReactNode } from "react";
import { getSiteSettings } from "@/lib/data";
import { Header } from "./Header";

export async function SiteShell({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-accent-contrast"
      >
        Skip to content
      </a>

      <Header siteTitle={settings.siteTitle} logo={settings.logo} />

      <main
        id="main-content"
        className="container-page flex flex-1 flex-col gap-8 py-8 md:gap-8 md:py-12"
      >
        {children}
      </main>
    </div>
  );
}
