import "server-only";
import type { Metadata } from "next";
import { type Guide, guidePath } from "@/content/guides";
import { home, plans } from "@/content/home";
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
    // A page's openGraph replaces the root layout's, so the shared fields and image are repeated here.
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      title: fullTitle,
      description,
      url: path,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.ogImage.alt }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/twitter-image"] },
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
        logo: `${siteUrl}/apple-icon.png`,
        description: site.description,
        email: content.pages.contact.email,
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

function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function guideJsonLd(guide: Guide) {
  const url = `${siteUrl}${guidePath(guide)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        image: `${siteUrl}/opengraph-image`,
        dateModified: guide.updated,
        inLanguage: site.language,
        mainEntityOfPage: url,
        author: { "@id": orgId },
        publisher: { "@id": orgId },
        citation: guide.sources.map((source) => source.href),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: guide.name, item: url },
        ],
      },
      faqJsonLd(guide.faq),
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
        offers: plans.map((plan) => ({
          "@type": "Offer",
          name: plan.name,
          price: plan.price,
          priceCurrency: "USD",
          description: plan.points.join(", "),
          url: `${siteUrl}/#pricing`,
        })),
      },
      faqJsonLd(home.faq.items),
    ],
  };
}
