import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteShell } from "@/components/site/site-shell";
import { BigLink } from "@/components/ui/action";
import { bookingHref } from "@/config/navigation";

export const metadata: Metadata = {
  title: "Pagina niet gevonden",
  robots: { index: false, follow: false },
};

/**
 * Een adres dat niet (meer) bestaat, of een verlopen link. In de gewone
 * omlijsting van de site, met de weg terug naar home en naar een afspraak.
 */
export default function NotFound() {
  return (
    <SiteShell header={<SiteHeader />}>
      <section aria-labelledby="niet-gevonden-titel" className="bg-ivory px-gutter py-section text-center">
        <h1 id="niet-gevonden-titel" className="mx-auto max-w-[14em] text-display-l font-semibold text-balance">
          Deze pagina bestaat niet
        </h1>
        <p className="mx-auto mt-6 max-w-measure text-lede">
          Misschien is de link verlopen of klopt het adres net niet. Via de homepage vind je alles terug.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <BigLink href={bookingHref}>Afspraak maken</BigLink>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center rounded-full border border-line-strong px-6 font-semibold transition-colors duration-(--duration-quick) hover:border-ink"
          >
            Naar de homepage
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
