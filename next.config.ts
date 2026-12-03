import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    // Basisbeveiliging voor elke pagina. Geen volledige script-CSP: die vraagt
    // een nonce per verzoek en maakt de vooraf gebouwde pagina's dynamisch.
    // HSTS zet Vercel zelf.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Niet in een frame van een andere site (tegen clickjacking).
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
          },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
    ];
  },
  async redirects() {
    // De pagina heette eerst Over ons; oude links en zoekresultaten blijven werken.
    return [
      { source: "/over-ons", destination: "/over-jessie", permanent: true },
      // Het oude Vercel-adres stuurt door naar het domein, zodat er één adres in
      // Google komt en oude links (ook in mails) blijven werken. /api niet: daar
      // komt de vaste taak van Vercel binnen.
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "novaluxe-seven.vercel.app" }],
        destination: "https://www.nova-luxe.nl/:path",
        permanent: true,
      },
    ];
  },
  typedRoutes: true,
  cacheComponents: true,
  images: {
    // AVIF waar de browser het kan (kleiner dan WebP), anders WebP.
    formats: ["image/avif", "image/webp"],
    // Een foto uit het beheer krijgt bij vervangen een nieuw adres, dus de
    // verkleinde versies mogen lang bewaard blijven (31 dagen).
    minimumCacheTTL: 2678400,
    // 50 voor de vervaagde salonfoto achter het brons, 90 voor grote foto's
    // zoals de salon in de opening, 75 voor de rest.
    qualities: [50, 75, 90],
    // Foto's uit het beheer staan in Vercel Blob (src/server/storage).
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com", port: "", pathname: "/fotos/**", search: "" },
    ],
  },
  experimental: {
    serverActions: {
      // Foto-uploads in het beheer: de browser verkleint eerst; een voor-en-na-paar
      // is samen ruim onder deze grens. Vercel staat maximaal 4,5 MB per verzoek toe.
      bodySizeLimit: "4mb",
    },
  },
};

export default nextConfig;
