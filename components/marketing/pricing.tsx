import Link from "next/link";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { home, plans } from "@/content/home";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="section bg-muted/40">
      <div className="container-site">
        <SectionHeading {...home.pricing} align="center" />

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {plans.map((plan, index) => {
            const featured = "featured" in plan && plan.featured;
            return (
              <Reveal key={plan.code} delay={index * 0.1} className="h-full">
                <article
                  className={cn(
                    "group flex h-full flex-col bg-card p-7 ring-1 ring-foreground/8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8",
                    featured && "beam shadow-xl shadow-primary/10 ring-0",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-mono text-xs font-semibold tracking-widest uppercase">{plan.name}</h3>
                    {featured ? <Badge variant="solid">Most popular</Badge> : null}
                  </div>
                  <p className="mt-6 flex items-baseline gap-1">
                    <span className="text-5xl font-semibold tracking-tighter">${plan.price}</span>
                    <span className="text-sm text-muted-foreground">/month{plan.price > 0 ? "*" : ""}</span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">+ sending at your provider&apos;s price</p>
                  <p className="mt-5 text-sm text-muted-foreground">{plan.blurb}</p>
                  <ul className="mt-6 space-y-3 border-t pt-6 text-sm">
                    {plan.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2.5} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href="/#waitlist" variant={featured ? "default" : "outline"} className="mt-8 w-full">
                    Join waitlist
                  </ButtonLink>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">
          * Subscriptions are non-refundable once purchased. You can cancel anytime with no cancellation fee, and you
          won&apos;t be charged again. See our{" "}
          <Link href="/refund-policy" className="underline underline-offset-4 transition-colors hover:text-primary">
            Refund &amp; Cancellation Policy
          </Link>{" "}
          or email{" "}
          <a href="mailto:admin@millions-mail.com" className="underline underline-offset-4 transition-colors hover:text-primary">
            admin@millions-mail.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}
