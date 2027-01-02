import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FinalCta } from "@/components/marketing/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import type { Guide, GuideTable } from "@/content/guides";
import { appUrl } from "@/content/home";
import { guideJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

const label = "font-mono text-[0.625rem] font-semibold tracking-widest text-muted-foreground uppercase";

function DataTable({ table }: { table: GuideTable }) {
  return (
    <div
      className="mt-6 overflow-x-auto bg-card ring-1 ring-foreground/10 focus-visible:outline-2 focus-visible:outline-primary"
      role="region"
      aria-label={table.caption}
      tabIndex={0}
    >
      <table className="w-full min-w-[40rem] text-sm">
        <caption className={cn(label, "border-b p-4 text-left")}>{table.caption}</caption>
        <thead>
          <tr className="border-b">
            {table.columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={cn("p-4 text-left font-semibold", index === table.highlightColumn && "bg-primary/10 text-primary")}
              >
                {column || <span className="sr-only">Feature</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={row[0]} className={cn("border-b last:border-0", rowIndex === table.highlightRow && "bg-primary/10")}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row" className="p-4 text-left font-medium">
                    {cell}
                  </th>
                ) : (
                  <td
                    key={index}
                    className={cn(
                      "tabular p-4 text-muted-foreground",
                      index === table.highlightColumn && "bg-primary/10 font-semibold text-primary",
                      rowIndex === table.highlightRow && "text-foreground",
                    )}
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Article layout for search landing pages. Everything is server-rendered so crawlers without JavaScript can read it. */
export function GuidePage({ guide }: { guide: Guide }) {
  const updated = new Date(guide.updated).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
  return (
    <main id="main">
      <article className="container-site max-w-4xl py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{guide.name}</li>
          </ol>
        </nav>

        <h1 className="heading-lg mt-6">{guide.heading}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          By Millions Mail · Last checked <time dateTime={guide.updated}>{updated}</time>
        </p>

        <div className="mt-8 border-l-2 border-primary bg-primary/5 p-6">
          <p className={label}>Short answer</p>
          <p className="mt-3 text-lg leading-relaxed">{guide.answer}</p>
        </div>

        <div className="mt-8">
          <ButtonLink href={appUrl} size="lg">
            Start free <ArrowRight />
          </ButtonLink>
        </div>

        {guide.sections.map((section) => (
          <section key={section.id} id={section.id} className="mt-14">
            <h2 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-7 text-muted-foreground">
                {paragraph}
              </p>
            ))}
            {section.list ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted-foreground marker:text-primary">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.table ? <DataTable table={section.table} /> : null}
            {section.note ? <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{section.note}</p> : null}
          </section>
        ))}

        <section id="faq" className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Frequently asked questions</h2>
          <div className="mt-6 border-t">
            {guide.faq.map((item) => (
              <div key={item.question} className="border-b py-5">
                <h3 className="font-medium">{item.question}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          <section>
            <h2 className={label}>Related</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {guide.related.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-medium underline underline-offset-4 hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className={label}>Sources</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {guide.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
      <FinalCta />
      <JsonLd data={guideJsonLd(guide)} />
    </main>
  );
}
