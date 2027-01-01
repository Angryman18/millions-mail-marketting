import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { appUrl, home } from "@/content/home";

export function FinalCta() {
  return (
    <section className="dark bg-background text-foreground relative isolate overflow-hidden py-24 md:py-32">
      <div className="bg-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000_20%,transparent_75%)]" aria-hidden="true" />
      <div className="glow absolute top-1/2 left-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 opacity-50" aria-hidden="true" />
      <div className="container-site flex flex-col items-center text-center">
        <Reveal>
          <h2 className="heading-lg max-w-3xl">
            {home.finalCta.title.split(" ").slice(0, -2).join(" ")}{" "}
            <span className="text-shimmer">{home.finalCta.title.split(" ").slice(-2).join(" ")}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lead mx-auto mt-5 max-w-xl">{home.finalCta.description}</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex w-full justify-center text-left">
          <ButtonLink href={appUrl} size="lg">
            Start free <ArrowRight />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
