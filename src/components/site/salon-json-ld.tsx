import { site } from "@/config/site";
import type { Weekday } from "@/domain/hours";
import { getSitePhotos } from "@/server/photos";
import { getWeeklyHours } from "@/server/schedule";

/*
 * Structured data voor zoekmachines (schema.org BeautySalon): naam, adres,
 * telefoon, openingstijden en Instagram, Facebook en TikTok. Alleen gegevens die ook op
 * de site staan; de openingstijden komen uit het beheer, net als in de footer.
 * Geen prijsklasse of reviews: die hebben we niet.
 */

const dayNames: Record<Weekday, string> = {
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
  7: "Sunday",
};

const base = (process.env.SITE_URL ?? "https://www.nova-luxe.nl").replace(/\/$/, "");

export async function SalonJsonLd() {
  const [week, photos] = await Promise.all([getWeeklyHours(), getSitePhotos()]);
  // Foto's staan in Vercel Blob (absoluut); lokaal in /uploads (relatief).
  const absolute = (url: string) => (url.startsWith("/") ? `${base}${url}` : url);
  const images = ["S04", "S01", "S03"].flatMap((shot) => (photos[shot] ? [absolute(photos[shot].url)] : []));

  const data = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${base}/#salon`,
    name: site.name,
    description: "Extensions en nagels in Kijkduin, Den Haag. Eén klant tegelijk, met persoonlijke aandacht en eerlijk advies.",
    url: `${base}/`,
    logo: `${base}/brand/novaluxe-logo.png`,
    ...(images.length > 0 && { image: images }),
    telephone: site.phone.href.replace("tel:", ""),
    email: site.email.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: "Zuid-Holland",
      addressCountry: "NL",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lon },
    openingHoursSpecification: (Object.entries(week) as [string, { opensAt: string; closesAt: string }[]][]).flatMap(
      ([day, ranges]) =>
        ranges.map((range) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${dayNames[Number(day) as Weekday]}`,
          opens: range.opensAt,
          closes: range.closesAt,
        })),
    ),
    sameAs: [site.instagram.href, site.facebook.href, site.tiktok.href],
  };

  return (
    <script
      type="application/ld+json"
      // Geen HTML in de JSON laten ontsnappen (aanbeveling uit de Next-docs).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
