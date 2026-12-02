import { renderShareImage, shareImageSize, shareImageType } from "@/server/share/share-image";

export const alt = "NovaLuxe, extensions en nagels in Kijkduin";
export const size = shareImageSize;
export const contentType = shareImageType;

export default function Image() {
  return renderShareImage(["S03", "S04"]);
}
