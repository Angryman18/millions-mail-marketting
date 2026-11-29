import { Container } from "@/components/ui/container";
import { IconCheck } from "@/components/ui/icons";
import { Section, SectionHeading } from "@/components/ui/section";
import { content } from "@/lib/content";

export function PricingComingSoon() {
  const { pricing } = content;

  return (
    <Section id="pricing" labelledBy="pricing-title">
      <Container>
        <div className="reveal">
          <SectionHeading
            id="pricing-title"
            eyebrow={pricing.eyebrow}
            title={pricing.title}
            description={pricing.description}
          />
        </div>

        <div className="reveal card mx-auto mt-12 max-w-2xl overflow-hidden shadow-[var(--elevation-2)]">
          <div className="grid sm:grid-cols-[1.1fr_0.9fr]">
            <div className="p-7 sm:p-8">
              <p className="eyebrow no-rule">{pricing.card.eyebrow}</p>
              <h3 className="headline-md">{pricing.card.title}</h3>
              <p className="body-md mt-3">{pricing.card.body}</p>
            </div>
            <ul className="space-y-3 border-t border-outline-variant bg-surface-container-low p-7 sm:border-t-0 sm:border-l sm:p-8">
              {pricing.card.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-on-surface">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
