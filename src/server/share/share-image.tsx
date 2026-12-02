/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) kent alleen <img>, geen next/image. */
import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { focusPosition } from "@/components/media/focus";
import { getSitePhotos } from "@/server/photos";

/*
 * Deelafbeelding (WhatsApp, Instagram, Google): links het logo op ivoor,
 * rechts een foto van de pagina in de boog met gouden rand, zoals op de site.
 * Geen tekst in de afbeelding: het logo draagt de naam, de titel en
 * beschrijving staan ernaast in de deelkaart. Wordt bij de build gemaakt; een
 * nieuwe foto in het beheer komt er bij de volgende deploy in.
 */

export const shareImageSize = { width: 1200, height: 630 };
export const shareImageType = "image/png";

const colors = { ivory: "#f6e9de", gold: "#d0a049", sand: "#c5b5a8" };

const logo = readFile(join(process.cwd(), "public/brand/novaluxe-logo.png"), "base64").then(
  (data) => `data:image/png;base64,${data}`,
);

/** Foto's staan in Vercel Blob (volledige URL); lokaal in public/uploads (pad), dan inlezen. */
async function source(url: string): Promise<string> {
  if (!url.startsWith("/")) return url;
  const data = await readFile(join(process.cwd(), "public", url), "base64");
  return `data:image/${url.endsWith(".png") ? "png" : "jpeg"};base64,${data}`;
}

/** `shots`: de eerste die in het beheer een foto heeft, wordt gebruikt. */
export async function renderShareImage(shots: string[]) {
  const [logoSrc, photos] = await Promise.all([logo, getSitePhotos()]);
  const photo = shots.map((shot) => photos[shot]).find(Boolean);
  const photoSrc = photo ? await source(photo.url) : null;

  const arch = { width: 400, height: 520 };
  const radius = { borderTopLeftRadius: arch.width / 2, borderTopRightRadius: arch.width / 2 };

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: colors.ivory }}>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
          {/* Logo is 1340 × 896. */}
          <img src={logoSrc} width={500} height={334} alt="" />
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", padding: "0 110px 0 0" }}>
          <div
            style={{
              display: "flex",
              padding: 9,
              border: `2px solid ${colors.gold}`,
              borderBottom: "none",
              borderTopLeftRadius: arch.width / 2 + 9,
              borderTopRightRadius: arch.width / 2 + 9,
            }}
          >
            {photo && photoSrc ? (
              <img
                src={photoSrc}
                width={arch.width}
                height={arch.height}
                alt=""
                style={{ objectFit: "cover", objectPosition: focusPosition[photo.focus], ...radius }}
              />
            ) : (
              <div style={{ display: "flex", ...arch, ...radius, background: colors.sand }} />
            )}
          </div>
        </div>
      </div>
    ),
    shareImageSize,
  );
}
