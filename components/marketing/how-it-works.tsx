import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { home } from "@/content/home";

export function HowItWorks() {
  const { steps } = home;
  return (
    <section id="how-it-works" className="section">
      <div className="container-site">
        <SectionHeading kicker={steps.kicker} title={steps.title} />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <svg className="absolute top-5 left-0 hidden h-px w-full overflow-visible md:block" aria-hidden="true">
            <line x1="0" y1="0" x2="100%" y2="0" stroke="var(--border)" strokeWidth="1" />
            <line
              x1="0"
              y1="0"
              x2="100%"
              y2="0"
              stroke="var(--primary)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              className="animate-dash"
            />
          </svg>
          {steps.items.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.12}>
              <li className="relative">
                <span className="relative z-10 flex size-10 items-center justify-center bg-foreground font-mono text-sm font-semibold text-background ring-4 ring-background">
                  {index + 1}
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
