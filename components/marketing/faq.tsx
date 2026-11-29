import { Container } from "@/components/ui/container";
import { IconChevronDown } from "@/components/ui/icons";
import { Section, SectionHeading } from "@/components/ui/section";
import { content } from "@/lib/content";

/** Native <details> accordion: zero JS, answers stay in the HTML for crawlers. */
export function Faq() {
  const { faq } = content;

  return (
    <Section id="faq" labelledBy="faq-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="reveal">
            <SectionHeading
              id="faq-title"
              align="left"
              eyebrow={faq.eyebrow}
              title={faq.title}
              description={faq.description}
            />
          </div>
          <div className="reveal divide-y divide-outline-variant border-y border-outline-variant">
            {faq.items.map((item, index) => (
              <details key={item.question} className="faq-item group" open={index === 0} name="faq">
                <summary className="flex items-center justify-between gap-4 py-5">
                  <h3 className="font-display text-[1.0625rem] font-semibold tracking-[-0.02em] text-on-surface">
                    {item.question}
                  </h3>
                  <IconChevronDown className="faq-chevron h-5 w-5 shrink-0 text-on-surface-variant transition-[rotate] duration-200" />
                </summary>
                <p className="body-md max-w-2xl pb-5">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
