import { ArrowRight, Sparkles } from "lucide-react";
import { HeroBackdrop } from "@/components/marketing/hero-backdrop";
import { LiveCampaign } from "@/components/marketing/live-campaign";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Reveal } from "@/components/ui/reveal";
import { appUrl, competitors, home, scenario } from "@/content/home";
import { compact, usd } from "@/lib/utils";

const rivals = competitors.filter((item) => !item.us && !item.oneTime);
const ours = competitors.find((item) => item.us)!;

export function Hero() {
  const { hero } = home;
  return (
    <section id="hero" className="relative isolate overflow-hidden pt-14 pb-24 md:pt-20 md:pb-32">
      <HeroBackdrop />
      <div className="glow absolute -top-40 left-1/2 -z-10 size-[42rem] -translate-x-1/2 opacity-60" aria-hidden="true" />

      <div className="container-site grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Reveal>
            <Badge variant="outline">
              <Sparkles className="text-primary" /> {hero.badge}
            </Badge>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="heading-xl mt-6">
              {hero.title}
              <br />
              <span className="text-shimmer">{hero.titleAccent}</span>{" "}
              <span className="mt-5 block text-xl leading-snug font-semibold tracking-tight md:text-2xl">{hero.subtitle}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead mt-6 max-w-xl">
              {hero.description.lead}{" "}
              <span className="font-semibold text-foreground underline decoration-destructive/70 decoration-2 underline-offset-4">
                {hero.description.loot}
              </span>{" "}
              {hero.description.middle}{" "}
              <span className="font-semibold text-primary">{hero.description.price}</span> {hero.description.tail}
            </p>
          </Reveal>
          <Reveal delay={0.24} className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href={appUrl} size="lg">
                Start free <ArrowRight />
              </ButtonLink>
              <ButtonLink href="/#pricing" variant="outline" size="lg">
                See pricing
              </ButtonLink>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">No credit card required · 5,000 emails a month free</p>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="mt-10 max-w-xl border-t pt-6">
              <p className="font-mono text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                {compact(scenario.emails)} emails a month costs
              </p>
              <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                {rivals.map((item) => (
                  <li key={item.name} className="flex items-center gap-1.5 text-muted-foreground">
                    <BrandLogo src={item.logo} className="size-4" />
                    {item.name}
                    <span className="font-semibold line-through decoration-destructive/70">{usd(item.monthly)}</span>
                  </li>
                ))}
                <li className="flex items-center gap-1.5 bg-primary/10 px-2 py-1 font-semibold text-primary ring-1 ring-primary/30">
                  <BrandLogo src={ours.logo} className="size-4" />
                  Millions Mail {usd(ours.monthly)}
                  <span className="text-xs font-normal">/mo</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} y={40}>
          <LiveCampaign />
        </Reveal>
      </div>
    </section>
  );
}
