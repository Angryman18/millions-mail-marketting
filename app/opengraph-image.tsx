import { content } from "@/lib/content";
import { renderOgImage } from "@/lib/og-image";

export const alt = content.site.ogImage.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage();
}
