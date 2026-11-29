import { Container } from "@/components/ui/container";
import { iconMap } from "@/components/ui/icons";
import { Section, SectionHeading } from "@/components/ui/section";
import { content } from "@/lib/content";

export function Reliability() {
  const { reliability } = content;

  return (
    <Section tone="inverse" labelledBy="reliability-title" className="relative isolate overflow-hidden">
      <div className="bg-grid-inverse pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="reveal lg:self-center">
            <SectionHeading
              id="reliability-title"
              align="left"
              inverse
              eyebrow={reliability.eyebrow}
              title={reliability.title}
              description={reliability.description}
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {reliability.items.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <li
                  key={item.title}
                  className="reveal rounded-[var(--radius-lg)] border border-inverse-outline bg-[color-mix(in_srgb,var(--inverse-on-surface)_4%,transparent)] p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[color-mix(in_srgb,var(--primary-fixed-dim)_14%,transparent)] text-primary-fixed-dim">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-inverse-on-surface">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-inverse-on-surface-variant">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
