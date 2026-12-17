import "server-only";
import raw from "@/content/site.json";

/**
 * Typed access to `content/site.json`: site metadata, navigation, the waitlist
 * form, footer and legal pages. Homepage marketing copy lives in `content/home.ts`.
 */

export type Link = { href: string; label: string };

export type NotifyFormCopy = {
  label: string;
  placeholder: string;
  submit: string;
  invalidEmail: string;
  dialog: {
    title: string;
    body: string;
    loading: string;
    pending: string;
    loadError: string;
    close: string;
  };
  success: { title: string; titleExisting: string; body: string; done: string };
};

type LegalSection = { heading?: string; paragraphs: string[] };
type PageMeta = { path: string; title: string; description: string };

export type SiteContent = {
  site: {
    name: string;
    tagline: string;
    title: string;
    description: string;
    locale: string;
    language: string;
    themeColor: string;
    category: string;
    keywords: string[];
    ogImage: { alt: string; headline: string; highlight: string; subline: string; footer: string };
  };
  nav: { links: Link[]; cta: Link; openLabel: string; closeLabel: string };
  notifyForm: NotifyFormCopy;
  footer: {
    blurb: string;
    columns: { title: string; links: Link[] }[];
    copyright: string;
    status: string;
  };
  pages: {
    contact: PageMeta & { eyebrow: string; heading: string; body: string; email: string; cta: Link };
    privacy: PageMeta & { eyebrow: string; heading: string; updated: string; sections: LegalSection[] };
    terms: PageMeta & { eyebrow: string; heading: string; updated: string; sections: LegalSection[] };
    refunds: PageMeta & { eyebrow: string; heading: string; updated: string; sections: LegalSection[] };
    notFound: { title: string; heading: string; body: string; cta: Link };
  };
};

export const content = raw as SiteContent;

/** Canonical origin. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
