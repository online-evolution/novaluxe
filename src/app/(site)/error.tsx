"use client";

import Link from "next/link";
import { useEffect } from "react";
import { site } from "@/config/site";

/**
 * Onverwachte fout op een openbare pagina, bijvoorbeeld als de database even
 * niet bereikbaar is. Geen technische melding: opnieuw proberen of bellen.
 * De echte fout staat in de serverlogs (via `digest`).
 */
export default function SiteError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error("Paginafout", error.digest ?? "");
  }, [error]);

  return (
    <section aria-labelledby="fout-titel" className="bg-ivory px-gutter py-section text-center">
      <h1 id="fout-titel" className="mx-auto max-w-[14em] text-display-m font-semibold text-balance">
        Er ging even iets mis
      </h1>
      <p className="mx-auto mt-6 max-w-measure text-lede">
        Deze pagina kon niet worden geladen. Probeer het opnieuw. Lukt het nog steeds niet, bel dan{" "}
        <a href={site.phone.href} className="figures underline decoration-gold underline-offset-4">
          {site.phone.display}
        </a>
        .
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <button type="button" onClick={() => retry()} className="gold-button px-7 py-3.5">
          Opnieuw proberen
        </button>
        <Link
          href="/"
          className="inline-flex min-h-12 items-center rounded-full border border-line-strong px-6 font-semibold transition-colors duration-(--duration-quick) hover:border-ink"
        >
          Naar de homepage
        </Link>
      </div>
    </section>
  );
}
