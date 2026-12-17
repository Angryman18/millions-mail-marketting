const EMAIL = /([\w.+-]+@[\w-]+\.[\w.-]*\w)/;

/** Renders a paragraph, turning any email address into a bold, underlined mailto link. */
function withEmailLinks(text: string) {
  return text.split(EMAIL).map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={`mailto:${part}`} className="font-semibold text-foreground underline decoration-2 underline-offset-4 transition-colors hover:text-primary">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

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
                <p key={paragraph.slice(0, 32)}>{withEmailLinks(paragraph)}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
