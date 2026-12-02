import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
    // 90 voor grote foto's, zoals de salon in de opening.
    qualities: [75, 90],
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
