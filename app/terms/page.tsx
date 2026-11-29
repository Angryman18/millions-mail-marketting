import { LegalPage } from "@/components/marketing/legal-page";
import { content } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = content.pages.terms;

export const metadata = pageMetadata(page);

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow={page.eyebrow}
      title={page.heading}
      updated={page.updated}
      sections={page.sections}
    />
  );
}
