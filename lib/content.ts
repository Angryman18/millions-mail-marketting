import "server-only";
import raw from "@/content/site.json";

/**
 * Typed access to `content/site.json` — the single source of truth for all
 * copy on the site. Server-only so the JSON is never bundled into client JS;
 * client components receive the strings they need as props.
 */

export type Tone = "brand" | "success" | "warning" | "neutral" | "outline";
export type IconName =
  | "server"
  | "gauge"
  | "calendar"
  | "chart"
  | "layers"
  | "shield"
  | "file"
  | "report"
  | "activity";

export type Link = { href: string; label: string };
export type BadgeData = { label: string; tone: Tone; live?: boolean };

export type Block =
  | {
      type: "fields";
      layout?: "list" | "grid";
      rows: { label: string; value: string }[];
    }
  | { type: "stats"; columns?: 2 | 4; items: { label: string; value: string }[] }
  | {
      type: "meter";
      label: string;
      value: string;
      percent: number;
      tone?: "primary" | "success";
      badges?: BadgeData[];
      note?: string;
    }
  | { type: "chips"; items: string[]; note?: string }
  | {
      type: "checklist";
      label?: string;
      columns?: 1 | 2;
      items: string[];
      badge?: BadgeData;
    }
  | {
      type: "calendar";
      days: string[];
      active: number;
      badge: BadgeData;
      time: string;
      note: string;
    }
  | {
      type: "list";
      label?: string;
      items: { title: string; meta?: string; badge: BadgeData }[];
    }
  | { type: "note"; text: string };

export type PanelData = {
  label?: string;
  header?: { kicker: string; title: string; badge?: BadgeData };
  blocks: Block[];
};

type Heading = { eyebrow: string; title: string; description?: string };

export type NotifyFormCopy = {
  label: string;
  placeholder: string;
  submit: string;
  hint: string;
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
    ogImage: { alt: string; headline: string; subline: string; footer: string };
  };
  nav: { links: Link[]; cta: Link; openLabel: string; closeLabel: string };
  notifyForm: NotifyFormCopy;
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    description: string;
    providersLabel: string;
    providers: string[];
    preview: PanelData;
  };
  pillars: { icon: IconName; label: string }[];
  features: Heading & {
    items: {
      icon: IconName;
      title: string;
      description: string;
      wide?: boolean;
      blocks: Block[];
    }[];
  };
  howItWorks: Heading & { steps: { title: string; description: string }[] };
  showcase: {
    eyebrow: string;
    title: string;
    description: string;
    points: string[];
    panel: PanelData;
  }[];
  reliability: Heading & {
    items: { icon: IconName; title: string; description: string }[];
  };
  pricing: Heading & {
    card: { eyebrow: string; title: string; body: string; points: string[] };
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    values: { title: string; text: string }[];
  };
  faq: Heading & { items: { question: string; answer: string }[] };
  finalCta: { title: string; description: string; formHint: string };
  footer: {
    blurb: string;
    columns: { title: string; links: Link[] }[];
    copyright: string;
    status: string;
  };
  pages: {
    contact: PageMeta & {
      eyebrow: string;
      heading: string;
      body: string;
      cta: Link;
    };
    privacy: PageMeta & {
      eyebrow: string;
      heading: string;
      updated: string;
      sections: LegalSection[];
    };
    terms: PageMeta & {
      eyebrow: string;
      heading: string;
      updated: string;
      sections: LegalSection[];
    };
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
