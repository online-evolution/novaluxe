import { SitePhoto } from "@/components/media/site-photo";
import { onBronze } from "./bronze-backdrop";

const tones = {
  cream: "bg-cream text-ink",
  ivory: "bg-ivory text-ink",
  bronze: `bg-bronze-deep text-cream ${onBronze}`,
};

/**
 * Blok op een pagina, in een van de huisstijlkleuren. Met een `shot` staat de
 * foto naast de tekst.
 */
export function PageSection({
  id,
  labelledBy,
  tone = "cream",
  shot,
  subject = "",
  landscape = false,
  contained = false,
  children,
}: {
  id?: string;
  labelledBy: string;
  tone?: keyof typeof tones;
  shot?: string;
  subject?: string;
  /** Liggende foto (3:2): die krijgt meer breedte dan de tekst. */
  landscape?: boolean;
  /** Niet over de volle breedte, maar gecentreerd zoals de kennismaking op de homepage. */
  contained?: boolean;
  children: React.ReactNode;
}) {
  const hasPhoto = Boolean(shot);

  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-8 px-gutter py-section-tight ${tones[tone]}`}>
      <div
        className={`${contained ? "mx-auto max-w-[76rem]" : ""} ${
          hasPhoto ? `grid items-center gap-12 lg:gap-16 ${landscape ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-2"}` : ""
        }`}
      >
        <div>{children}</div>
        {shot && (
          <SitePhoto
            shot={shot}
            subject={subject}
            className={`w-full ${landscape ? "aspect-[3/2]" : "aspect-[4/5]"}`}
            sizes={landscape ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 46vw, 100vw"}
          />
        )}
      </div>
    </section>
  );
}

/**
 * Tekst en een staande foto naast elkaar, gecentreerd zoals de kennismaking op
 * de homepage. Met `photoFirst` staat de foto op desktop links, zodat
 * opeenvolgende blokken om en om lopen. Met `media` staat daar iets anders dan
 * een vaste foto, bijvoorbeeld een voor en na.
 */
export function SplitSection({
  id,
  labelledBy,
  tone = "cream",
  shot,
  subject = "",
  media,
  photoFirst = false,
  square = false,
  children,
}: {
  id?: string;
  labelledBy: string;
  tone?: keyof typeof tones;
  shot?: string;
  subject?: string;
  media?: React.ReactNode;
  photoFirst?: boolean;
  /** Vierkante foto (1:1) in plaats van 4:5. */
  square?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-8 px-gutter py-section-tight ${tones[tone]}`}>
      <div className="mx-auto grid max-w-[76rem] items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-7 ${photoFirst ? "lg:order-last" : ""}`}>{children}</div>
        {media ? (
          <div className="mx-auto w-3/4 sm:w-1/2 lg:col-span-5 lg:w-full">{media}</div>
        ) : (
          shot && (
            <SitePhoto
              shot={shot}
              subject={subject}
              className={`mx-auto w-3/4 sm:w-1/2 lg:col-span-5 lg:w-full ${square ? "aspect-square" : "aspect-[4/5]"}`}
              sizes={splitPhotoSizes}
            />
          )
        )}
      </div>
    </section>
  );
}

export const splitPhotoSizes = "(min-width: 1024px) 460px, (min-width: 640px) 50vw, 75vw";

export function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-display-m font-semibold text-balance">
      {children}
    </h2>
  );
}
