import type { MetadataRoute } from "next";

/*
 * De openbare pagina's voor zoekmachines. Niet erin: het beheer, de
 * bevestigingspagina na een aanvraag en de persoonlijke plaatsingslinks (die
 * staan op noindex). Adressen volgen metadataBase / SITE_URL.
 */
const base = (process.env.SITE_URL ?? "https://www.nova-luxe.nl").replace(/\/$/, "");

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/extensions", priority: 0.9 },
  { path: "/nagels", priority: 0.9 },
  { path: "/reserveren", priority: 0.8 },
  { path: "/over-jessie", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority }) => ({
    url: `${base}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
