"use client";

import { useEffect } from "react";
import { site } from "@/config/site";

/**
 * Laatste vangnet als zelfs de basisopmaak van de site niet laadt. Vervangt de
 * root layout, dus met eigen <html> en eenvoudige opmaak in de pagina zelf.
 */
export default function GlobalError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error("Sitefout", error.digest ?? "");
  }, [error]);

  return (
    <html lang="nl">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          padding: "2rem 1rem",
          background: "#f6e9de",
          color: "#332c25",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <title>{`Er ging iets mis · ${site.name}`}</title>
        <main style={{ maxWidth: "34rem" }}>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: "2.25rem", lineHeight: 1.1, margin: 0 }}>
            Er ging even iets mis
          </h1>
          <p style={{ fontSize: "1.125rem", lineHeight: 1.6, marginTop: "1.25rem" }}>
            De website kon niet worden geladen. Probeer het opnieuw. Lukt het nog steeds niet, bel dan{" "}
            <a href={site.phone.href} style={{ color: "inherit" }}>
              {site.phone.display}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: "2rem",
              minHeight: "3rem",
              padding: "0 1.75rem",
              border: 0,
              borderRadius: "9999px",
              background: "#d0a049",
              color: "#332c25",
              font: "inherit",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Opnieuw proberen
          </button>
        </main>
      </body>
    </html>
  );
}
