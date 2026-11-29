import type { BadgeData, Tone } from "@/lib/content";
import { cn } from "@/lib/utils";

const tones: Record<Tone, string> = {
  brand: "bg-primary-fixed text-on-primary-fixed border-transparent",
  success: "bg-success-container text-success border-transparent",
  warning: "bg-warning-container text-on-warning border-transparent",
  neutral: "bg-surface-container text-on-surface-variant border-outline-variant",
  outline: "bg-surface-container-lowest text-on-surface-variant border-outline-variant",
};

const dots: Partial<Record<Tone, string>> = {
  warning: "bg-warning",
  success: "bg-success",
  brand: "bg-primary",
};

export function Badge({
  children,
  className,
  tone = "neutral",
  live = false,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: Tone;
  live?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[0.6875rem] font-medium leading-5",
        tones[tone],
        className,
      )}
    >
      {live ? (
        <span
          className={cn("live-dot h-1.5 w-1.5 rounded-full", dots[tone] ?? "bg-current")}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  );
}

export function DataBadge({ badge, className }: { badge: BadgeData; className?: string }) {
  return (
    <Badge tone={badge.tone} live={badge.live} className={className}>
      {badge.label}
    </Badge>
  );
}
