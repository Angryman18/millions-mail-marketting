import { renderIcon } from "@/lib/icon-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  // iOS applies its own mask, so no radius.
  return renderIcon(180, 0);
}
