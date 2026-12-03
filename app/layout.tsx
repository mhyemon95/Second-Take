import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { getSiteSettings } from "@/lib/data";
import { getSiteUrl } from "@/lib/utils";
import { ThemeScript } from "@/components/theme/ThemeScript";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();
  const description =
    settings.footerDescription ||
    "Second Take is an editorial film review journal — considered criticism, ratings, and cinema essays.";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${settings.siteTitle} — Editorial Film Reviews`,
      template: `%s · ${settings.siteTitle}`,
    },
    description,
    openGraph: {
      type: "website",
      siteName: settings.siteTitle,
      title: `${settings.siteTitle} — Editorial Film Reviews`,
      description,
      url: siteUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: `${settings.siteTitle} — Editorial Film Reviews`,
      description,
    },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="en"
      data-theme={settings.themePreference === "dark" ? "dark" : "light"}
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${inter.variable}`}
    >
      <head>
        <ThemeScript defaultTheme={settings.themePreference} />
      </head>
      <body>{children}</body>
    </html>
  );
}
