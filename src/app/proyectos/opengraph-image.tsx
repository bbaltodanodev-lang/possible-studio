import { renderOgImage, ogSize, ogContentType } from "@/lib/og-image";
import { sectionPageSeo } from "@/data/seo";

const title = sectionPageSeo["proyectos"].title;

export const alt = `Possible Studio | ${title}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage(title);
}
