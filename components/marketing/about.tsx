import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { content } from "@/lib/content";

export function About() {
  const { about } = content;

  return (
    <Section id="about" tone="low" labelledBy="about-title">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 id="about-title" className="headline-lg">
              {about.title}
            </h2>
            <div className="mt-6 space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="body-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <dl className="reveal grid gap-4 sm:grid-cols-2">
            {about.values.map((value, index) => (
              <div key={value.title} className="card p-5">
                <dt className="flex items-center gap-2 font-display text-base font-semibold tracking-[-0.02em] text-on-surface">
                  <span className="data text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                  {value.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-on-surface-variant">{value.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
