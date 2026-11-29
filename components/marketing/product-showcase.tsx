import { Panel } from "@/components/marketing/panel";
import { Container } from "@/components/ui/container";
import { IconCheck } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ProductShowcase() {
  return (
    <Section>
      <Container>
        <div className="space-y-20 lg:space-y-28">
          {content.showcase.map((item, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={item.title}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"
              >
                <div className={cn("reveal", reversed && "lg:order-2")}>
                  <p className="eyebrow">{item.eyebrow}</p>
                  <h2 className="headline-lg">{item.title}</h2>
                  <p className="body-lg mt-4">{item.description}</p>
                  <ul className="mt-6 space-y-3">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-on-surface-variant">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-fixed text-primary">
                          <IconCheck className="h-3.5 w-3.5" strokeWidth={2} />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={cn("reveal", reversed && "lg:order-1")}>
                  <Panel panel={item.panel} as="div" />
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
