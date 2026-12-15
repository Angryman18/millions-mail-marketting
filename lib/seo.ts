import "server-only";
import type { Metadata } from "next";
import { home } from "@/content/home";
import { content, siteUrl } from "@/lib/content";

const { site } = content;

/** Per-page metadata with canonical URL and matching Open Graph/Twitter fields. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} — ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path },
    twitter: { title: fullTitle, description },
  };
}

const orgId = `${siteUrl}/#organization`;

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: siteUrl,
        logo: `${siteUrl}/apple-icon`,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: site.name,
        url: siteUrl,
        description: site.description,
        inLanguage: site.language,
        publisher: { "@id": orgId },
      },
    ],
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: site.name,
        description: site.description,
        url: siteUrl,
        applicationCategory: site.category,
        operatingSystem: "Web",
        publisher: { "@id": orgId },
        featureList: home.steps.items.map((step) => step.title),
      },
      {
        "@type": "FAQPage",
        mainEntity: home.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
