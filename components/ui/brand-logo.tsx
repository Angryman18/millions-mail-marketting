import Image from "next/image";
import { cn } from "@/lib/utils";

/** A third-party or own logo, clipped to a circle, with no background tile. */
export function BrandLogo({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return (
    <span className={cn("inline-flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full", className)}>
      <Image src={src} alt={alt} width={40} height={40} unoptimized className="size-full object-contain" />
    </span>
  );
}
