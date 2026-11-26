import { splitPhotoSizes } from "@/components/page/page-section";
import { getGallery } from "@/server/photos";
import { BeforeAfter } from "./before-after";
import { PhotoPlaceholder } from "./photo-placeholder";

/**
 * Een voor en na uit Jessies werk, van één soort (extensions of nagels), op een
 * vaste plek naast de tekst. `position` kiest het hoeveelste paar van die soort,
 * in de volgorde van het beheer, zodat twee plekken op een pagina elk een ander
 * paar tonen. Is er (nog) geen paar, dan staat er een lege plek.
 */
export async function CategoryBeforeAfter({
  category,
  position,
  subject,
}: {
  category: "nails" | "extensions";
  position: number;
  /** Wat er op de lege plek staat zolang er geen paar is. */
  subject: string;
}) {
  const { pairs } = await getGallery();
  const pair = pairs.filter((item) => item.category === category)[position];
  if (!pair) return <PhotoPlaceholder shot="Voor en na" subject={subject} className="photo-arch aspect-[4/5] w-full" />;

  return (
    <BeforeAfter
      before={pair.before}
      after={pair}
      alt={pair.alt ?? pair.caption ?? subject}
      caption={pair.caption}
      focus={pair.focus}
      sizes={splitPhotoSizes}
    />
  );
}
