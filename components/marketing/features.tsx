import { Blocks } from "@/components/marketing/panel";
import { Container } from "@/components/ui/container";
import { iconMap } from "@/components/ui/icons";
import { Section, SectionHeading } from "@/components/ui/section";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Features() {
  const { features } = content;

  return (
    <Section id="features" labelledBy="features-title">
      <Container>
        <div className="reveal">
          <SectionHeading
            id="features-title"
            eyebrow={features.eyebrow}
            title={features.title}
            description={features.description}
          />
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {features.items.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <li
                key={feature.title}
                className={cn(
                  "reveal card card-interactive flex flex-col p-5 sm:p-6",
                  feature.wide &&
                    "md:col-span-2 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-8",
                )}
              >
                <div className={cn(!feature.wide && "flex-1")}>
                  <span className="icon-tile">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="headline-md mt-4">{feature.title}</h3>
                  <p className="body-md mt-2">{feature.description}</p>
                </div>
                <Blocks
                  blocks={feature.blocks}
                  className={cn(
                    "mt-5 rounded-[var(--radius-md)] border border-outline-variant bg-surface p-3",
                    feature.wide && "lg:mt-0",
                  )}
                />
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
