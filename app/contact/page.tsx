import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { content } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = content.pages.contact;

export const metadata = pageMetadata(page);

export default function ContactPage() {
  return (
    <main id="main" className="section">
      <Container className="max-w-2xl">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1 className="headline-lg">{page.heading}</h1>
        <p className="body-lg mt-4">{page.body}</p>
        <div className="mt-8">
          <Button href={page.cta.href}>{page.cta.label}</Button>
        </div>
      </Container>
    </main>
  );
}
