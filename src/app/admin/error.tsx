"use client";

import Link from "next/link";
import { useEffect } from "react";

/**
 * Onverwachte fout in het beheer, bijvoorbeeld als de database even niet
 * bereikbaar is. In gewone taal, zonder technische melding; de echte fout
 * staat in de serverlogs (via `digest`).
 */
export default function AdminError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error("Beheerfout", error.digest ?? "");
  }, [error]);

  return (
    <div className="max-w-2xl">
      <h1 className="text-display-m font-medium">Er ging even iets mis</h1>
      <p className="mt-4 max-w-measure text-ink-soft">
        Deze pagina kon niet worden geladen. Probeer het over een paar seconden opnieuw. Er is niets verloren gegaan:
        wat al was opgeslagen, staat er nog.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="button" onClick={() => retry()} className="gold-button px-7 py-3.5">
          Opnieuw proberen
        </button>
        <Link href="/admin" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">
          Naar Vandaag
        </Link>
      </div>
    </div>
  );
}
