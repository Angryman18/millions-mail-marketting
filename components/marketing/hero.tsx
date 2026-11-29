import { NotifyForm } from "@/components/marketing/notify-form";
import { Panel } from "@/components/marketing/panel";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { iconMap } from "@/components/ui/icons";
import { content } from "@/lib/content";

export function Hero() {
  const { hero, notifyForm, pillars } = content;

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div className="hero-backdrop pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <Container className="grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 lg:pb-24 lg:pt-24">
        <div className="text-center lg:text-left">
          <Badge tone="brand" live className="px-3 py-1 text-xs">
            {hero.badge}
          </Badge>
          {/* LCP element: rendered immediately, never animated in. */}
          <h1 id="hero-title" className="display mt-6">
            {hero.title} <span className="text-gradient">{hero.titleAccent}</span>
          </h1>
          <p className="body-lg mx-auto mt-6 max-w-xl lg:mx-0">{hero.description}</p>

          <div id="waitlist" className="mt-8 scroll-mt-28">
            <NotifyForm copy={notifyForm} source="hero" className="mx-auto lg:mx-0" />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-start">
            <span className="kicker">{hero.providersLabel}</span>
            <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              {hero.providers.map((provider) => (
                <li key={provider} className="text-sm font-medium text-on-surface-variant">
                  {provider}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Panel panel={hero.preview} className="mx-auto w-full max-w-xl lg:max-w-none" />
      </Container>

      <div className="border-y border-outline-variant bg-surface-container-lowest/70">
        <Container>
          <ul className="grid grid-cols-2 md:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = iconMap[pillar.icon];
              return (
                <li
                  key={pillar.label}
                  className="flex items-center gap-3 py-5 pr-2 md:justify-center md:px-4"
                >
                  <Icon className="h-5 w-5 shrink-0 text-primary" />
                  <span className="label-md text-on-surface">{pillar.label}</span>
                </li>
              );
            })}
          </ul>
        </Container>
      </div>
    </section>
  );
}
