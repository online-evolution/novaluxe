import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import { sharedOpenGraph } from "@/lib/seo";
import { bodoni, familjen } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} · Extensions en nagels in ${site.area}`,
    template: `%s · ${site.name}`,
  },
  description:
    "Extensions en nagels in Kijkduin, Den Haag. Bij NovaLuxe werkt Jessie met één klant tegelijk: Genius Wefts met een invisible techniek, BIAB, gellak en acryl.",
  openGraph: sharedOpenGraph,
  twitter: { card: "summary_large_image" },
  // Basis voor absolute adressen in metadata (canonical, Open Graph).
  metadataBase: new URL(process.env.SITE_URL ?? "https://www.nova-luxe.nl"),
  // Live sinds de koppeling van www.nova-luxe.nl (2026-12-02): productie mag in
  // Google, previews van Vercel niet. Beheer en bevestigingspagina's zetten zelf noindex.
  robots: process.env.VERCEL_ENV === "production" ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fffdfc",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${familjen.variable} ${bodoni.variable}`}
      style={
        {
          "--nl-font-display": "var(--font-bodoni)",
          "--nl-font-body": "var(--font-familjen)",
        } as React.CSSProperties
      }
    >
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
