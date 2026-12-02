import type { Metadata } from "next";
import { site } from "@/config/site";

/*
 * Metadata per pagina: titel, beschrijving, canonieke URL en Open Graph.
 * Open Graph uit de root layout wordt door een pagina met eigen openGraph
 * helemaal vervangen (Next voegt alleen op het bovenste niveau samen), dus de
 * gedeelde velden staan hier en gaan met elke pagina mee. De deelafbeelding
 * komt uit opengraph-image.tsx in de map van de pagina.
 */

export const sharedOpenGraph = {
  type: "website",
  locale: "nl_NL",
  siteName: site.name,
} as const;

export function pageMetadata({
  title,
  description,
  path,
}: {
  /** Zonder " · NovaLuxe": dat zet de titelsjabloon van de root layout erachter. */
  title: string;
  description: string;
  /** Pad van de pagina, bijvoorbeeld "/extensions". */
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...sharedOpenGraph, title: `${title} · ${site.name}`, description, url: path },
  };
}
