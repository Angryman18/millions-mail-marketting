import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { content } from "@/lib/content";

const page = content.pages.notFound;

export const metadata: Metadata = {
  title: page.title,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="section">
      <Container className="max-w-2xl text-center">
        <p className="data text-sm font-semibold text-primary">404</p>
        <h1 className="headline-lg mt-3">{page.heading}</h1>
        <p className="body-lg mt-4">{page.body}</p>
        <div className="mt-8">
          <Button href={page.cta.href}>{page.cta.label}</Button>
        </div>
      </Container>
    </main>
  );
}
