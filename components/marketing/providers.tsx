import { Server } from "lucide-react";
import { providerLogos } from "@/content/provider-logos";

const CUSTOM = { name: "Your own SMTP server", viewBox: "", svg: "" };
const items = [...providerLogos, CUSTOM];

export function Providers() {
  const loop = [...items, ...items];
  return (
    <section aria-label="Works with any SMTP provider" className="border-y bg-muted/40 py-6">
      <div className="container-site flex items-center gap-8">
        <p className="hidden shrink-0 font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase md:block">
          Any SMTP, including
        </p>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
            {loop.map((item, index) => (
              <li
                key={`${item.name}-${index}`}
                aria-hidden={index >= items.length}
                className="flex items-center gap-2.5 text-sm font-semibold tracking-tight whitespace-nowrap text-foreground/75"
              >
                {item === CUSTOM ? (
                  <Server className="size-5 shrink-0 text-primary" aria-hidden="true" />
                ) : (
                  <svg
                    viewBox={item.viewBox}
                    className="size-5 shrink-0"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: item.svg }}
                  />
                )}
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
