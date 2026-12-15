import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return <Image src="/logo.webp" alt="" width={32} height={32} priority className={cn("size-8", className)} />;
}

/** Wordmark: lowercase "millions" + a solid mono "MAIL" tag. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 leading-none", className)}>
      <span className="font-brand text-[1.25rem] font-extrabold tracking-[-0.04em]">millions</span>
      <span className="bg-foreground px-1.5 py-[3px] font-mono text-[0.6rem] font-bold tracking-[0.22em] text-background transition-colors group-hover:bg-primary">
        MAIL
      </span>
    </span>
  );
}

export function Logo({ name, className }: { name: string; className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label={`${name} home`}>
      <LogoMark className="transition-transform duration-300 group-hover:-rotate-6" />
      <Wordmark />
    </Link>
  );
}
