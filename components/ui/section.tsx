import { cn } from "@/lib/utils";

const tones = {
  default: "bg-surface",
  low: "bg-surface-container-low",
  lowest: "bg-surface-container-lowest",
  inverse: "bg-inverse-surface text-inverse-on-surface",
} as const;

export function Section({
  id,
  children,
  className,
  tone = "default",
  labelledBy,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tone?: keyof typeof tones;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("section", tones[tone], className)}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
  inverse = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  inverse?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className={cn("eyebrow", inverse && "text-primary-fixed-dim")}>{eyebrow}</p>
      ) : null}
      <h2 id={id} className={cn("headline-lg", inverse && "text-inverse-on-surface")}>
        {title}
      </h2>
      {description ? (
        <p className={cn("body-lg mt-4", inverse && "text-inverse-on-surface-variant")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
