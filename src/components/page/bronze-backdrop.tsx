import Image from "next/image";
import { focusPosition } from "@/components/media/focus";
import { getSitePhotos } from "@/server/photos";

/**
 * Achtergrond in brons met een salonfoto (`shot`) die langzaam door de ruimte
 * schuift. Hoort in een ouder met `relative isolate overflow-hidden`. Zonder
 * foto blijft het brons.
 */
/**
 * Voor een blok op brons: een crème focusrand (de bronzen rand valt weg op
 * brons) en een zachte schaduw achter koppen en tekst, zodat ze ook boven een
 * lichte plek in de foto goed leesbaar blijven.
 */
export const onBronze = "[&_:focus-visible]:outline-cream [&_:is(h1,h2,p)]:[text-shadow:0_1px_16px_rgb(30_20_14/0.55)]";

export async function BronzeBackdrop({
  shot,
  sizes,
  preload = false,
}: {
  shot: string;
  sizes: string;
  /** In de opening van een pagina is deze foto het grootste beeld (LCP): meteen laden. */
  preload?: boolean;
}) {
  const photo = (await getSitePhotos())[shot];

  return (
    // Eigen achtergrond: de blend werkt alleen binnen deze laag (z-index).
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bronze-deep">
      {photo && (
        <Image
          src={photo.url}
          alt=""
          fill
          sizes={sizes}
          // Op 38% dekking en zwart-wit in het brons valt kwaliteit 50 niet op.
          quality={50}
          preload={preload}
          className="cta-foto hero-pan object-cover"
          style={{ objectPosition: focusPosition[photo.focus] }}
        />
      )}
      <div className="hero-licht" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_58%,rgb(58_40_26/0.7),rgb(58_40_26/0.3)_100%)]" />
    </div>
  );
}
