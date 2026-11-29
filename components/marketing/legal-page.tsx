import { Container } from "@/components/ui/container";

export function LegalPage({
  eyebrow,
  title,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated?: string;
  sections: { heading?: string; paragraphs: string[] }[];
}) {
  return (
    <main id="main" className="section">
      <Container className="max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="headline-lg">{title}</h1>
        {updated ? <p className="mt-3 text-sm text-on-surface-muted">{updated}</p> : null}
        <div className="prose-legal mt-10">
          {sections.map((section, i) => (
            <section key={section.heading ?? i}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </section>
          ))}
        </div>
      </Container>
    </main>
  );
}
