import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  className,
}: {
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="kicker">{kicker}</p>
      <h2 className="heading-lg mt-4">{title}</h2>
      {description ? <p className={cn("lead mt-5", align === "center" && "mx-auto max-w-2xl")}>{description}</p> : null}
    </Reveal>
  );
}
