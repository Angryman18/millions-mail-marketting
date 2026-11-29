import { NotifyForm } from "@/components/marketing/notify-form";
import { Container } from "@/components/ui/container";
import { content } from "@/lib/content";

export function FinalCta() {
  const { finalCta, notifyForm } = content;

  return (
    <section aria-labelledby="cta-title" className="px-4 pb-16 sm:px-6 lg:px-10">
      <div className="cta-surface relative isolate overflow-hidden rounded-[var(--radius-xl)]">
        <div className="bg-grid-inverse pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <Container className="py-16 text-center sm:py-20">
          <h2 id="cta-title" className="headline-lg text-on-primary">
            {finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[color-mix(in_srgb,var(--on-primary)_86%,transparent)]">
            {finalCta.description}
          </p>
          <NotifyForm
            copy={{ ...notifyForm, hint: finalCta.formHint }}
            source="footer-cta"
            inverse
            className="mx-auto mt-8"
          />
        </Container>
      </div>
    </section>
  );
}
