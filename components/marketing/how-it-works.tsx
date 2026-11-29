import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { content } from "@/lib/content";

export function HowItWorks() {
  const { howItWorks } = content;

  return (
    <Section id="how-it-works" tone="low" labelledBy="how-title">
      <Container>
        <div className="reveal">
          <SectionHeading
            id="how-title"
            eyebrow={howItWorks.eyebrow}
            title={howItWorks.title}
            description={howItWorks.description}
          />
        </div>

        <ol className="relative mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {howItWorks.steps.map((step, index) => (
            <li key={step.title} className="reveal card relative p-6">
              <span className="data inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-on-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="headline-md mt-5">{step.title}</h3>
              <p className="body-md mt-2">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
