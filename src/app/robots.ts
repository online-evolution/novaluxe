import type { MetadataRoute } from "next";

/*
 * Productie mag in zoekmachines, behalve het beheer, de vaste taak en de
 * pagina's na een aanvraag. Previews van Vercel helemaal niet (zie ook de
 * robots-metatag in src/app/layout.tsx).
 */
const base = (process.env.SITE_URL ?? "https://www.nova-luxe.nl").replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/reserveren/ontvangen", "/reserveren/plaatsing/"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
