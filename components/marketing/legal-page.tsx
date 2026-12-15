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
      <div className="container-site max-w-3xl">
        <p className="kicker">{eyebrow}</p>
        <h1 className="heading-lg mt-4">{title}</h1>
        {updated ? <p className="mt-3 text-sm text-muted-foreground">{updated}</p> : null}
        <div className="prose-legal mt-10">
          {sections.map((section, index) => (
            <section key={section.heading ?? index}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
